import { z } from 'zod'
import prismaClient from '../prisma/prismaClient'
import { ResourceNotFoundError } from '../../errors/errors/ResourceNotFoundError'
import { reasons } from '../../errors/reasons'
import { CreateUserBodySchema, UpdateUserBodySchema } from '../../schemas/user.schema'

export const findUserById = async (userId: number) => {
	try {
		const user = await prismaClient.user.findUnique({
			where: { id: userId },
			include: { habits: true },
		})
		if (!user) {
			throw new ResourceNotFoundError(reasons.admin.notFound, `User with ID ${userId} not found`)
		}
		return user
	} catch (error) {
		throw new ResourceNotFoundError(reasons.admin.notFound, `Error finding user by ID`)
	}
}

export const createUser = async (userData: z.infer<typeof CreateUserBodySchema>) => {
	const newUser = await prismaClient.user.create({ data: userData })
	return newUser
}

export const createUserWithHashedPassword = async (userData: z.infer<typeof CreateUserBodySchema>, hashedPassword: string) => {
	return await prismaClient.user.create({
		data: { ...userData, password: hashedPassword },
	})
}

export const getAllUsers = async () => {
	try {
		return await prismaClient.user.findMany()
	} catch (error) {
		throw new ResourceNotFoundError(reasons.admin.notFound, `Error fetching users`)
	}
}

export const updateUser = async (userId: number, userData: z.infer<typeof UpdateUserBodySchema>) => {
	try {
		const updatedUser = await prismaClient.user.update({
			where: { id: userId },
			data: userData,
		})
		return updatedUser
	} catch (error) {
		throw new ResourceNotFoundError(reasons.admin.notFound, `Error updating user with ID ${userId}`)
	}
}

export const deleteUser = async (userId: number) => {
	try {
		const deletedUser = await prismaClient.user.delete({
			where: { id: userId },
		})
		return deletedUser
	} catch (error) {
		throw new ResourceNotFoundError(reasons.admin.notFound, `Error deleting user with ID ${userId}`)
	}
}

export const getUserByLogin = async (login: string) => {
	return await prismaClient.user.findFirst({ where: { login } })
}
