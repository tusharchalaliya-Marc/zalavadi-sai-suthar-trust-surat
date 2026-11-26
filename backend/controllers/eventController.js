const Event = require('../models/Event');
const Member = require('../models/Member');

// @desc    Get all events (upcoming, past, filter by category)
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const { status, category, search } = req.query;

    let events = await Event.find({});

    if (status) {
      events = events.filter(e => e.status === status);
    }

    if (category) {
      events = events.filter(e => e.category === category);
    }

    if (search) {
      const s = search.toLowerCase();
      events = events.filter(e => {
        return (
          e.titleGujarati.toLowerCase().includes(s) ||
          e.titleEnglish.toLowerCase().includes(s) ||
          (e.descriptionGujarati && e.descriptionGujarati.toLowerCase().includes(s)) ||
          (e.venue && e.venue.toLowerCase().includes(s)) ||
          (e.city && e.city.toLowerCase().includes(s))
        );
      });
    }

    // Sort by date (descending)
    events.sort((a, b) => new Date(b.date) - new Date(a.date));

    return res.status(200).json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get event by ID
// @route   GET /api/events/:id
// @access  Public
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    return res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Admin
exports.createEvent = async (req, res) => {
  try {
    const newEvent = await Event.create({
      ...req.body,
      registeredMembers: [],
    });

    return res.status(201).json({
      success: true,
      message: 'Event created successfully',
      event: newEvent,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Admin
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      event: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Admin
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    await Event.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Register for an event
// @route   POST /api/events/:id/register
// @access  Public / Member
exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (event.status !== 'upcoming') {
      return res.status(400).json({ success: false, message: 'Registrations are closed for this event.' });
    }

    const { name, phone, email, ticketsCount = 1 } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone number are required for registration' });
    }

    const registrationCode = `EVT-${Math.floor(100000 + Math.random() * 900000)}`;
    const registeredMembers = event.registeredMembers || [];

    // Check if already registered with this phone
    const alreadyRegistered = registeredMembers.some(r => r.phone === phone);
    if (alreadyRegistered) {
      return res.status(400).json({
        success: false,
        message: 'A registration has already been made with this phone number.',
      });
    }

    const newRegistration = {
      memberId: req.user ? req.user.memberId : null,
      name,
      phone,
      email: email || (req.user ? req.user.email : ''),
      ticketsCount: parseInt(ticketsCount, 10) || 1,
      registeredAt: new Date(),
      registrationCode,
    };

    registeredMembers.push(newRegistration);

    await Event.findByIdAndUpdate(req.params.id, { registeredMembers });

    return res.status(200).json({
      success: true,
      message: 'Event registration successful! Please save your registration code.',
      registrationCode,
      registration: newRegistration,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get attendees for event (Admin only)
// @route   GET /api/events/:id/attendees
// @access  Admin
exports.getAttendees = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    return res.status(200).json({
      success: true,
      totalAttendees: event.registeredMembers ? event.registeredMembers.length : 0,
      attendees: event.registeredMembers || [],
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
