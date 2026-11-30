import type { NextFunction, Request, RequestHandler, Response } from 'express';
import jwt from 'jsonwebtoken';

import { Post } from '../models/index.js';
import type { CreatePostBody, PostParams } from '../types.js';
import { getRequiredEnv } from '../utils/index.js';

const BEARER_PREFIX = 'Bearer ';

// Step 1: Base Authentication (Extracts & Validates Token)
// Generic over route params so it can sit in front of handlers with typed params.
export const authenticate = <P>(req: Request<P>, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith(BEARER_PREFIX)) {
    res.status(401).json({
      success: false,
      message: 'Not authorized, no token provided',
    });
    return;
  }

  const token = authHeader.slice(BEARER_PREFIX.length);

  try {
    const decoded = jwt.verify(token, getRequiredEnv('JWT_SECRET'));
    if (typeof decoded === 'string' || typeof decoded.id !== 'string' || typeof decoded.email !== 'string') {
      throw new Error('Invalid token payload');
    }
    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch {
    res.status(401).json({
      success: false,
      message: 'Not authorized, token failed or expired',
    });
  }
};

// Step 2: Verifies the userId in the body matches the authenticated user (runs AFTER authenticate)
export const checkOwnership: RequestHandler<Record<string, string>, unknown, CreatePostBody> = (req, res, next) => {
  const { userId } = req.body;
  if (!userId || userId !== req.user?.id) {
    res.status(401).json({
      success: false,
      message: 'User validation failed.',
    });
    return;
  }

  next();
};

export const checkPostOwnership: RequestHandler<PostParams> = async (req, res, next) => {
  try {
    const post = await Post.findByPk(req.params.postId);

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found',
      });
      return;
    }

    if (String(post.userId) !== String(req.user?.id)) {
      res.status(403).json({
        success: false,
        message: 'Not authorized: this is not your post',
      });
      return;
    }

    req.post = post; // lets the next controller reuse it instead of re-fetching
    next();
  } catch (error) {
    next(error);
  }
};
