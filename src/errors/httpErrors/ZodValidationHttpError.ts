import { CustomHttpError } from './CustomHttpError'

export class ZodValidationHttpError extends CustomHttpError {
	statusCode = 400

	constructor(
		reason: string,
		message: string,
		public details: {
			[p: string]: string[] | undefined
			[p: number]: string[] | undefined
			[p: symbol]: string[] | undefined
		}
	) {
		super(reason, message)
		Object.setPrototypeOf(this, ZodValidationHttpError.prototype)
	}

	serializeErrors(): {
		reason: string
		message: string
		details: {
			[p: string]: string[] | undefined
			[p: number]: string[] | undefined
			[p: symbol]: string[] | undefined
		}
	} {
		return { message: this.message, reason: this.reason, details: this.details }
	}
}
