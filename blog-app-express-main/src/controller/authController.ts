import type { RequestHandler } from 'express';

import { User } from '../models/index.js';
import type { AuthRequestBody } from '../types.js';
import { generateToken } from '../utils/index.js';

type AuthHandler = RequestHandler<Record<string, string>, unknown, AuthRequestBody>;

// 1. SIGNUP (Register User)
export const signup: AuthHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
      return;
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
      return;
    }

    const newUser = await User.create({
      email,
      password,
    });

    const token = generateToken(newUser.id, newUser.email);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token
    });
  } catch (error) {
    next(error);
  }
};

// 2. LOGIN User
export const login: AuthHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
      return;
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
      return;
    }

    const isPasswordValid = await user.validPassword(password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
      return;
    }

    const token = generateToken(user.id, user.email);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      me: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      }
    });
  } catch (error) {
    next(error);
  }
};
