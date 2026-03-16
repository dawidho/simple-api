export class UserDto {
	id: number
	login: string
	email: string | null

	constructor(user: { id: number; login: string; email: string | null }) {
		this.id = user.id
		this.login = user.login
		this.email = user.email
	}
}
