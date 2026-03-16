import { z } from 'zod'

export const UserIdParamsSchema = z.object({
	userId: z.coerce.number().int().positive('User ID must be a positive integer'),
})

export const CreateUserBodySchema = z.object({
	email: z.email('Invalid email format'),
	password: z.string().min(8, 'Password must be at least 8 characters'),
	login: z.string().min(1, 'Login is required'),
})

export const UpdateUserBodySchema = z.object({
	email: z.email('Invalid email format').optional(),
	password: z.string().min(8, 'Password must be at least 8 characters').optional(),
	login: z.string().min(1, 'Login is required').optional(),
})
