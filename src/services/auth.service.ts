import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { CreateUserBodySchema } from '../schemas/user.schema'
import * as userRepo from '../database/repository/user.repository'

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your_refresh_secret'
const JWT_EXPIRES_IN = '15m'
const JWT_REFRESH_EXPIRES_IN = '7d'

export const hashPassword = async (password: string) => {
	const saltRounds = 10
	return await bcrypt.hash(password, saltRounds)
}

export const comparePassword = async (password: string, hash: string) => {
	return await bcrypt.compare(password, hash)
}

export const generateTokens = (userId: number) => {
	const accessToken = jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
	const refreshToken = jwt.sign({ userId }, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN })
	return { accessToken, refreshToken }
}

export const registerUser = async (userData: z.infer<typeof CreateUserBodySchema>) => {
	const hashedPassword = await hashPassword(userData.password)
	return await userRepo.createUserWithHashedPassword(userData, hashedPassword)
}

export const loginUser = async (login: string, password: string) => {
	const user = await userRepo.getUserByLogin(login)
	if (!user) throw new Error('Invalid credentials')
	const valid = await comparePassword(password, user.password)
	if (!valid) throw new Error('Invalid credentials')
	const tokens = generateTokens(user.id)
	return { user, ...tokens }
}

export const refreshToken = async (token: string) => {
	try {
		const payload = jwt.verify(token, JWT_REFRESH_SECRET) as { userId: number }
		return generateTokens(payload.userId)
	} catch {
		throw new Error('Invalid refresh token')
	}
}
