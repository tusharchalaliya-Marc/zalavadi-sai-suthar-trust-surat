const ContactMessage = require('../models/ContactMessage');

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
exports.submitMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
    }

    const newMessage = await ContactMessage.create({
      name,
      email,
      phone,
      subject,
      message,
      status: 'new',
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been received! Our committee representative will contact you shortly.',
      messageId: newMessage._id,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all contact messages (Admin)
// @route   GET /api/contact
// @access  Admin
exports.getMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find({});
    messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update contact message status
// @route   PUT /api/contact/:id
// @access  Admin
exports.updateMessage = async (req, res) => {
  try {
    const updated = await ContactMessage.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Message status updated',
      contactMessage: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Admin
exports.deleteMessage = async (req, res) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Message deleted',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
