import { CustomHttpError } from './CustomHttpError'

export class BadRequestError extends CustomHttpError {
	statusCode = 400

	constructor(reason: string, message: string) {
		super(reason, message)
		Object.setPrototypeOf(this, BadRequestError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
