const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Comment = require('../models/Comment');

// Create post
router.post('/', async (req, res) => {
  try {
    const post = new Post({ content: req.body.content });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all posts
router.get('/', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// Get post with comments
router.get('/:postId', async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const comments = await Comment.find({ postId: post._id }).sort({ createdAt: 1 });
    res.json({ post, comments });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
