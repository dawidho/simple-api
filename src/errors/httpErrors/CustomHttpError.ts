import { CustomError } from '../CustomError'

export abstract class CustomHttpError extends CustomError {
	abstract statusCode: number

	abstract serializeErrors(): {
		reason: string // const keys we agree ahead
		message: string // explicit string error message
		details?: {
			[p: string]: string[] | undefined
			[p: number]: string[] | undefined
			[p: symbol]: string[] | undefined
		} // fields with error
	}
}
