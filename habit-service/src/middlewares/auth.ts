import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '../config'

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
	const authHeader = req.headers.authorization
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		res.status(401).json({ message: 'Unauthorized' })
		return
	}

	const token = authHeader.slice('Bearer '.length)
	try {
		const payload = jwt.verify(token, config.jwtSecret) as { userId?: number }
		if (!payload.userId) {
			res.status(401).json({ message: 'Unauthorized' })
			return
		}

		req.user = { userId: payload.userId }
		next()
	} catch {
		res.status(401).json({ message: 'Unauthorized' })
	}
}

