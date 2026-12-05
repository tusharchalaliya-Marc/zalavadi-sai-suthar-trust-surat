const Donation = require('../models/Donation');

// @desc    Get donations (public honor roll & statistics)
// @route   GET /api/donations
// @access  Public
exports.getDonations = async (req, res) => {
  try {
    const { purpose, search } = req.query;
    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');

    let donations = await Donation.find({});

    if (!isAdmin) {
      // Only verified and opt-in for honor roll
      donations = donations.filter(d => d.status === 'verified' && d.displayInHonorRoll);
    }

    if (purpose) {
      donations = donations.filter(d => d.purpose === purpose);
    }

    if (search) {
      const s = search.toLowerCase();
      donations = donations.filter(d => {
        return (
          d.donorNameGujarati.toLowerCase().includes(s) ||
          d.donorNameEnglish.toLowerCase().includes(s) ||
          d.village.toLowerCase().includes(s) ||
          d.receiptNumber.toLowerCase().includes(s)
        );
      });
    }

    // Sort by receiptDate or createdAt descending
    donations.sort((a, b) => new Date(b.receiptDate || b.createdAt) - new Date(a.receiptDate || a.createdAt));

    // For public visitors, hide exact bank transaction reference IDs
    const safeDonations = donations.map(d => {
      const copy = d.toObject ? d.toObject() : { ...d };
      if (!isAdmin) {
        delete copy.transactionReference;
        if (copy.isAnonymous) {
          copy.donorNameGujarati = 'ગુપ્ત દાતા';
          copy.donorNameEnglish = 'Anonymous Donor';
        }
      }
      return copy;
    });

    return res.status(200).json({
      success: true,
      count: safeDonations.length,
      donations: safeDonations,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get donation campaigns and aggregate stats
// @route   GET /api/donations/stats
// @access  Public
exports.getDonationStats = async (req, res) => {
  try {
    const all = await Donation.find({ status: 'verified' });

    let totalAmount = 0;
    const byPurpose = {
      temple_bhavan: { title: 'સમાજ ભવન નિર્માણ', collected: 0, target: 5000000 },
      education_aid: { title: 'શિક્ષણ સહાય ફંડ', collected: 0, target: 1500000 },
      medical_fund: { title: 'મેડિકલ રાહત ફંડ', collected: 0, target: 1000000 },
      general_fund: { title: 'સામાન્ય કલ્યાણ ફંડ', collected: 0, target: 2000000 },
      gau_seva: { title: 'ગૌ સેવા અને અન્નક્ષેત્ર', collected: 0, target: 500000 },
    };

    all.forEach(d => {
      const amt = Number(d.amount) || 0;
      totalAmount += amt;
      if (byPurpose[d.purpose]) {
        byPurpose[d.purpose].collected += amt;
      }
    });

    return res.status(200).json({
      success: true,
      totalAmount,
      totalDonors: all.length,
      campaigns: byPurpose,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Record or submit a donation
// @route   POST /api/donations
// @access  Public / Private
exports.createDonation = async (req, res) => {
  try {
    const {
      donorNameGujarati,
      donorNameEnglish,
      village,
      amount,
      purpose,
      paymentMethod,
      transactionReference,
      isAnonymous,
      displayInHonorRoll,
      notes,
    } = req.body;

    if (!donorNameEnglish || !amount || !village) {
      return res.status(400).json({ success: false, message: 'Please provide donor name, amount, and village' });
    }

    const count = await Donation.countDocuments();
    const receiptNumber = `REC-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;

    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');

    const donation = await Donation.create({
      donorNameGujarati: donorNameGujarati || donorNameEnglish,
      donorNameEnglish,
      village,
      amount: Number(amount),
      purpose: purpose || 'general_fund',
      paymentMethod: paymentMethod || 'upi',
      transactionReference: transactionReference || 'OFFLINE',
      receiptNumber,
      receiptDate: new Date().toISOString().split('T')[0],
      status: isAdmin ? 'verified' : 'pending',
      isAnonymous: Boolean(isAnonymous),
      displayInHonorRoll: displayInHonorRoll !== undefined ? Boolean(displayInHonorRoll) : true,
      notes: notes || '',
      memberId: req.user ? req.user.memberId : null,
    });

    return res.status(201).json({
      success: true,
      message: isAdmin
        ? 'Donation receipt recorded successfully'
        : 'Donation submission received! Verification receipt generated.',
      receiptNumber,
      donation,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Verify donation (Admin)
// @route   PUT /api/donations/:id/verify
// @access  Admin
exports.verifyDonation = async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Donation.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Donation record not found' });
    }
    return res.status(200).json({
      success: true,
      message: `Donation status updated to ${status}`,
      donation: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete donation (Admin)
// @route   DELETE /api/donations/:id
// @access  Admin
exports.deleteDonation = async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Donation record deleted',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
