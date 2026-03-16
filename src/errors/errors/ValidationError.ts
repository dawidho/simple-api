// Errors to be thrown on service layer only!
import { CustomError } from '../CustomError'

export class ValidationError extends CustomError {
	constructor(reason: string, message?: string) {
		super(reason, message)
	}
}
