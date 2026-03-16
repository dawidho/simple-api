import { Router } from 'express'

import * as userController from '../controllers/user.controller'
import { validateBody, validateParams } from '../middlewares/validation'
import { CreateUserBodySchema, UpdateUserBodySchema, UserIdParamsSchema } from '../schemas/user.schema'
import { handlerDecorator } from '../middlewares/error.handler'

const userRoutes = Router()

userRoutes.get('/users', handlerDecorator(userController.getAllUsers))
userRoutes.post('/users', validateBody(CreateUserBodySchema), handlerDecorator(userController.createUser))
userRoutes.get('/users/:userId',validateParams(UserIdParamsSchema),handlerDecorator(userController.getUserById))
userRoutes.patch(
  '/users/:userId',
  validateParams(UserIdParamsSchema),
  validateBody(UpdateUserBodySchema),
  handlerDecorator(userController.updateUser)
)
userRoutes.delete(
  '/users/:userId',
  validateParams(UserIdParamsSchema),
  handlerDecorator(userController.deleteUser)
)

export default userRoutes
