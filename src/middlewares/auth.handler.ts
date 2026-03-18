import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { AuthError } from '../errors/errors/AuthError'
import { reasons } from '../errors/reasons'

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'

export const authHandler = (req: Request, res: Response, next: NextFunction) => {
	const authHeader = req.headers.authorization
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		throw new AuthError(reasons.auth.missing, 'Authorization header missing or malformed')
	}

	const token = authHeader.split(' ')[1]
	try {
		const payload = jwt.verify(token, JWT_SECRET)
		req.user = payload
		next()
	} catch (err) {
		throw new AuthError(reasons.auth.invalid, 'Invalid or expired token')
	}
}
