import { Router } from 'express';

import authRouter from './routes/auth.js';
import postsRouter from './routes/posts.js';
import ragRouter from './routes/rag.js';

const router = Router();

router.use('/ai', ragRouter);
router.use('/posts', postsRouter);
router.use('/auth', authRouter);

export default router;
