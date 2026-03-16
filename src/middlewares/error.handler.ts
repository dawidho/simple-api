import { ErrorRequestHandler, NextFunction, Request, RequestHandler, Response } from 'express'
import { HttpError } from 'http-errors'
import { ZodError } from 'zod'
import { CustomHttpError } from '../errors/httpErrors/CustomHttpError'
import { ValidationHttpError } from '../errors/httpErrors/ValidationHttpError'
import { ZodValidationHttpError } from '../errors/httpErrors/ZodValidationHttpError'
import { reasons } from '../errors/reasons'

export const errorHandler: ErrorRequestHandler = (err: Error | HttpError | CustomHttpError, req, res, next) => {
	if (err instanceof ZodError) {
		const validationError = new ZodValidationHttpError(
			reasons.validation.zodError,
			'Could not process payload because of invalid data',
			err.flatten().fieldErrors
		)
		res.status(validationError.statusCode).send(validationError.serializeErrors())
		return
	}

	if (err instanceof CustomHttpError) {
		res.status(err.statusCode).send(err.serializeErrors())
		return
	}

	if (err instanceof HttpError) {
		res.status(err.statusCode).send({ code: err.statusCode, reason: err.reason, message: err.message })
		return
	}

	if (err instanceof SyntaxError) {
		const syntaxError = new ValidationHttpError(reasons.validation.error, 'Could not process payload because of invalid syntax')
		res.status(syntaxError.statusCode).send(syntaxError.serializeErrors())
		return
	}

	if (err instanceof Error) {
		res.status(500).send({ code: 500, reason: reasons.unknown, message: err.message || 'Unknown error' })
		return
	}
}

export const handlerDecorator =
	(handler: RequestHandler) =>
	async (req: Request, res: Response, next: NextFunction): Promise<void> => {
		try {
			await handler(req, res, next)
		} catch (err) {
			next(err)
		}
	}
