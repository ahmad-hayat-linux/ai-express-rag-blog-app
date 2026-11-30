import { Router } from 'express';

import * as authController from '../../controller/authController.js';

const authRouter = Router();

authRouter.post('/register', authController.signup);
authRouter.post('/login', authController.login);

export default authRouter;
