const express = require('express');
const router = express.Router();
const { globalSearch } = require('../controllers/searchController');
const { protect, requireApproved } = require('../middleware/auth');

router.get('/', protect, requireApproved, globalSearch);

module.exports = router;
