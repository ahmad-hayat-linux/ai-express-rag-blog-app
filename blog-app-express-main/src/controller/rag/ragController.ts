import type { RequestHandler } from 'express';

import { answerQuestion, answerQuestionStream } from '../../services/ragQueryService.js';
import type { AskQuestionBody } from '../../types.js';

type AskHandler = RequestHandler<Record<string, string>, unknown, AskQuestionBody>;

export const askQuestion: AskHandler = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (!question || question.trim() === '') {
      res.status(400).json({
        success: false,
        message: 'Question is required',
      });
      return;
    }

    const result = await answerQuestion(question);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const askQuestionStream: AskHandler = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (!question || question.trim() === '') {
      res.status(400).json({ success: false, message: 'Question is required' });
      return;
    }

    // Streaming Headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    await answerQuestionStream(question, (chunk) => {
      res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    });

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    // Once streaming has started the status is already sent, so the error handler can't respond.
    if (!res.headersSent) {
      next(error);
    } else {
      res.end();
    }
  }
};
