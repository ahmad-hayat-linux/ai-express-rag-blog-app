import { Router } from 'express';

import { askQuestion, askQuestionStream } from '../../controller/rag/ragController.js';
import { authenticate } from '../../middleware/auth.js';

const ragRouter = Router();

ragRouter.post('/ask', authenticate, askQuestion);
ragRouter.post('/ask-stream', askQuestionStream);

export default ragRouter;
