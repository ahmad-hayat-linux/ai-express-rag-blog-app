import type { RequestHandler } from 'express';

import { Post, User } from '../models/index.js';
import { addIngestJob } from '../queues/ragQueue.js';
import type { CreatePostBody, PostParams, UpdatePostBody } from '../types.js';

const POST_AUTHOR_INCLUDE = {
  model: User,
  attributes: ['id', 'email'],
};

// 1. Create Post
export const createPost: RequestHandler<Record<string, string>, unknown, CreatePostBody> = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    const newPost = await Post.create({
      title,
      content,
      userId,
    });
    await addIngestJob(newPost);

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get All Posts
export const getAllPosts: RequestHandler = async (_req, res, next) => {
  try {
    const posts = await Post.findAll({
      include: POST_AUTHOR_INCLUDE,
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get Specific Post by ID
export const getPostById: RequestHandler<PostParams> = async (req, res, next) => {
  try {
    const post = await Post.findByPk(req.params.postId, {
      include: POST_AUTHOR_INCLUDE,
    });

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update Post (With Owner Authorization)
export const updatePost: RequestHandler<PostParams, unknown, UpdatePostBody> = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    // checkPostOwnership has already loaded and authorized this post.
    const { post } = req;

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found',
      });
      return;
    }

    if (title) post.title = title;
    if (content) post.content = content;

    await post.save();

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete Post (With Owner Authorization)
export const deletePost: RequestHandler<PostParams> = async (req, res, next) => {
  try {
    // checkPostOwnership has already loaded and authorized this post.
    const { post } = req;

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found',
      });
      return;
    }

    await post.destroy();

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
