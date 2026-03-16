import { CustomHttpError } from './CustomHttpError'

export class BadGatewayError extends CustomHttpError {
	statusCode = 502

	constructor(reason: string, message: string) {
		super(reason, message)
		Object.setPrototypeOf(this, BadGatewayError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
	} {
		return { reason: this.reason, message: this.message }
	}
}
