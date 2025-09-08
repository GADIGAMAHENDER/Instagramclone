const express = require('express');
const multer = require('multer');
const auth = require('../middleware/authMiddleware');
const Post = require('../models/Post');
const router = express.Router();

// Configure image upload storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});

const upload = multer({ storage });

// Route: POST /api/posts (create a post)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const newPost = new Post({
      user: req.user.id,
      imageUrl: `/uploads/${req.file.filename}`,
      caption: req.body.caption,
    });
    await newPost.save();
    res.status(201).json({ message: 'Post created', post: newPost });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create post' });
  }
});

module.exports = router;
