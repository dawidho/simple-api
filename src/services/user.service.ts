import { z } from 'zod'

import * as authService from './auth.service'
import * as userRepo from '../database/repository/user.repository'
import { CreateUserBodySchema, UpdateUserBodySchema } from '../schemas/user.schema'

export const getAllUsers = async () => {
	try {
		const users = await userRepo.getAllUsers()
		return users
	} catch (error) {
		throw error
	}
}

export const getUserById = async (userId: number) => {
	try {
		return await userRepo.findUserById(userId)
	} catch (error) {
		throw error
	}
}

export const createUser = async (userData: z.infer<typeof CreateUserBodySchema>) => {
	try {
		return await authService.registerUser(userData)
	} catch (error) {
		throw error
	}
}

export const updateUser = async (userId: number, userData: z.infer<typeof UpdateUserBodySchema>) => {
	try {
		return await userRepo.updateUser(userId, userData)
	} catch (error) {
		throw error
	}
}

export const deleteUser = async (userId: number) => {
	try {
		return await userRepo.deleteUser(userId)
	} catch (error) {
		throw error
	}
}
