import { CustomHttpError } from './CustomHttpError'
export class ValidationHttpError extends CustomHttpError {
	statusCode = 400

	constructor(
		public message: string,
		public reason: string
	) {
		super(reason, message)
		Object.setPrototypeOf(this, ValidationHttpError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
