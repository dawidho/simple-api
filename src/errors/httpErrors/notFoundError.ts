import { CustomHttpError } from './CustomHttpError'

export class NotFoundError extends CustomHttpError {
	statusCode = 404

	constructor(reason: string, message: string) {
		super(reason, message)
		Object.setPrototypeOf(this, NotFoundError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
