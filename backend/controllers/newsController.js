const News = require('../models/News');

// @desc    Get all news & announcements
// @route   GET /api/news
// @access  Public
exports.getNews = async (req, res) => {
  try {
    const { category, search, urgentOnly } = req.query;

    let newsList = await News.find({});

    if (category) {
      newsList = newsList.filter(n => n.category === category);
    }

    if (urgentOnly === 'true') {
      newsList = newsList.filter(n => n.isUrgent);
    }

    if (search) {
      const s = search.toLowerCase();
      newsList = newsList.filter(n => {
        return (
          n.titleGujarati.toLowerCase().includes(s) ||
          n.titleEnglish.toLowerCase().includes(s) ||
          n.contentGujarati.toLowerCase().includes(s) ||
          n.contentEnglish.toLowerCase().includes(s) ||
          (n.besnuDetails && n.besnuDetails.deceasedName && n.besnuDetails.deceasedName.toLowerCase().includes(s))
        );
      });
    }

    // Sort by publishDate or createdAt descending
    newsList.sort((a, b) => new Date(b.publishDate || b.createdAt) - new Date(a.publishDate || a.createdAt));

    return res.status(200).json({
      success: true,
      count: newsList.length,
      news: newsList,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single news article
// @route   GET /api/news/:id
// @access  Public
exports.getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    return res.status(200).json({
      success: true,
      news,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create news / announcement / besnu
// @route   POST /api/news
// @access  Admin
exports.createNews = async (req, res) => {
  try {
    const newArticle = await News.create({
      ...req.body,
      author: req.body.author || (req.user ? req.user.email : 'સમાજ કારોબારી'),
    });

    return res.status(201).json({
      success: true,
      message: 'Article published successfully',
      news: newArticle,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update news
// @route   PUT /api/news/:id
// @access  Admin
exports.updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    const updated = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.status(200).json({
      success: true,
      message: 'Article updated successfully',
      news: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete news
// @route   DELETE /api/news/:id
// @access  Admin
exports.deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    await News.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Article deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
