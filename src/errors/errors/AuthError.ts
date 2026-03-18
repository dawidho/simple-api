import { CustomError } from '../CustomError'

export class AuthError extends CustomError {
	constructor(reason: string, message?: string) {
		super(reason, message)
	}
}
