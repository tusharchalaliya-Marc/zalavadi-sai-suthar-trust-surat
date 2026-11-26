const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getAttendees,
} = require('../controllers/eventController');
const { protect, optionalAuth, authorize } = require('../middleware/auth');

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/:id/register', optionalAuth, registerForEvent);
router.get('/:id/attendees', protect, authorize('admin', 'super_admin'), getAttendees);
router.post('/', protect, authorize('admin', 'super_admin'), createEvent);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateEvent);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteEvent);

module.exports = router;
