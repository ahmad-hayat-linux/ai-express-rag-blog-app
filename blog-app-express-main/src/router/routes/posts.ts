import { Router } from 'express';

import * as postController from '../../controller/postController.js';
import { askQuestion, askQuestionStream } from '../../controller/rag/ragController.js';
import { authenticate, checkOwnership, checkPostOwnership } from '../../middleware/auth.js';

const postRouter = Router();

postRouter.post('/createPost', authenticate, checkOwnership, postController.createPost);
postRouter.get('/getPostById/:postId', authenticate, postController.getPostById);
postRouter.put('/updatePost/:postId', authenticate, checkPostOwnership, postController.updatePost);
postRouter.delete('/deletePost/:postId', authenticate, checkPostOwnership, postController.deletePost);
postRouter.get('/getAllPosts', authenticate, postController.getAllPosts);
postRouter.post('/ask', authenticate, askQuestion);
postRouter.post('/ask-stream', askQuestionStream);

export default postRouter;
