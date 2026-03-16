import { CustomHttpError } from './CustomHttpError'

export class ConflictError extends CustomHttpError {
	statusCode = 409

	constructor(reason: string, message: string) {
		super(reason, message)
		Object.setPrototypeOf(this, ConflictError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
