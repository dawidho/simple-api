import { CustomError } from '../CustomError'

export class ResourceNotFoundError extends CustomError {
	constructor(reason: string, message?: string) {
		super(reason, message)
	}
}
