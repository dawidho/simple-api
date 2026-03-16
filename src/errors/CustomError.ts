export abstract class CustomError extends Error {
	public reason: string

	constructor(reason: string, message?: string) {
		super(message ?? 'Error thrown in Service layer')
		this.reason = reason
		this.name = this.constructor.name

		// only because we are extending a builtin class
		Object.setPrototypeOf(this, new.target.prototype)
	}
}
