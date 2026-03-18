import { Router } from 'express'
import * as authService from '../services/auth.service'
import { handlerDecorator } from '../middlewares/error.handler'

const authRoutes = Router();

// Login
authRoutes.post('/login', handlerDecorator(async (req, res) => {
  const { login, password } = req.body;
  const result = await authService.loginUser(login, password);
  res.json(result);
}));

// Refresh token
authRoutes.post('/refresh', handlerDecorator(async (req, res) => {
  const { refreshToken } = req.body;
  const tokens = await authService.refreshToken(refreshToken);
  res.json(tokens);
}));

export default authRoutes;

