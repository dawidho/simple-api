import { CustomHttpError } from './CustomHttpError'

export class UnauthorizedError extends CustomHttpError {
	statusCode = 401

	constructor(reason: string, message: string) {
		super(reason, message)
		Object.setPrototypeOf(this, UnauthorizedError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
