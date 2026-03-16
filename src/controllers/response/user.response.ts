import { UserDto } from '../../dtos/user.dto'

export const createUserResponse = (user: UserDto) => {
	return {
		id: user.id,
		login: user.login,
		email: user.email,
	}
}

export const createGetAllUsersResponse = (users: Array<UserDto>) => {
	return users.map(user => ({ id: user.id, login: user.login, email: user.email }))
}

export const createGetUserByIdResponse = (user: any) => {
	return {
		id: user.id,
		login: user.login,
		email: user.email,
		habits: user.habits || [],
	}
}

// export const createUpdateUserResponse = (result: { userId: string; status: string }) => {
// 	return {
// 		userId: result.userId,
// 		status: result.status,
// 	}
// }
