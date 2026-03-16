import { CustomHttpError } from './CustomHttpError'

export class TooManyRequestsError extends CustomHttpError {
	statusCode = 429

	constructor(reason: string, message: string) {
		super(reason, message)
		Object.setPrototypeOf(this, TooManyRequestsError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
