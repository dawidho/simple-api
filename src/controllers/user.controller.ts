import { NextFunction, Request, Response } from 'express'
import { ResourceNotFoundError } from '../errors/errors/ResourceNotFoundError'
import { NotFoundError } from '../errors/httpErrors/notFoundError'
import * as userService from '../services/user.service'
import { createGetAllUsersResponse, createGetUserByIdResponse } from './response/user.response'
import { UpdateUserBodySchema, UserIdParamsSchema } from '../schemas/user.schema'

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { userId } = UserIdParamsSchema.parse(req.params)
		const user = await userService.getUserById(userId)
		const response = createGetUserByIdResponse(user)
		res.status(200).json(response)
	} catch (error) {
		if (error instanceof ResourceNotFoundError) {
			throw new NotFoundError(error.reason, error.message)
		}
		next(error)
	}
}

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const users = await userService.getAllUsers()
		const response = createGetAllUsersResponse(users)

		res.status(200).json(response)
	} catch (error) {
		if (error instanceof ResourceNotFoundError) {
			throw new NotFoundError(error.reason, error.message)
		}
		next(error)
	}
}

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const user = await userService.createUser(req.body)
		res.status(201).json(user)
	} catch (error) {
		next(error)
	}
}

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { userId } = UserIdParamsSchema.parse(req.params)
		const userData = UpdateUserBodySchema.parse(req.body)
		const updatedUser = await userService.updateUser(userId, userData)
		const response = createGetUserByIdResponse(updatedUser)
		res.status(200).json(response)
	} catch (error) {
		if (error instanceof ResourceNotFoundError) {
			throw new NotFoundError(error.reason, error.message)
		}
		next(error)
	}
}

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { userId } = UserIdParamsSchema.parse(req.params)
		await userService.deleteUser(userId)
		res.status(204).send()
	} catch (error) {
		if (error instanceof ResourceNotFoundError) {
			throw new NotFoundError(error.reason, error.message)
		}
		next(error)
	}
}
