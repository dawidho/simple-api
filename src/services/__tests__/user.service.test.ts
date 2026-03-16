import * as userService from '../user.service'
import * as userRepo from '../../database/repository/user.repository'

jest.mock('../../database/repository/user.repository')

describe('userService', () => {
	const mockUser = { id: 1, login: 'test', email: 'test@test.com', password: 'password' }

	beforeEach(() => {
		jest.clearAllMocks()
	})

	it('getAllUsers returns users from repository', async () => {
		;(userRepo.getAllUsers as jest.Mock).mockResolvedValue([mockUser])
		const users = await userService.getAllUsers()
		expect(users).toEqual([mockUser])
		expect(userRepo.getAllUsers).toHaveBeenCalled()
	})

	it('getUserById returns user from repository', async () => {
		;(userRepo.findUserById as jest.Mock).mockResolvedValue(mockUser)
		const user = await userService.getUserById(1)
		expect(user).toEqual(mockUser)
		expect(userRepo.findUserById).toHaveBeenCalledWith(1)
	})

	it('createUser returns created user', async () => {
		;(userRepo.createUser as jest.Mock).mockResolvedValue(mockUser)
		const userData = { email: 'test@test.com', password: 'password', login: 'test' }
		const user = await userService.createUser(userData)
		expect(user).toEqual(mockUser)
		expect(userRepo.createUser).toHaveBeenCalledWith(userData)
	})

	it('updateUser returns updated user', async () => {
		;(userRepo.updateUser as jest.Mock).mockResolvedValue({ ...mockUser, login: 'updated' })
		const userData = { login: 'updated' }
		const user = await userService.updateUser(1, userData)
		expect(user).toEqual({ ...mockUser, login: 'updated' })
		expect(userRepo.updateUser).toHaveBeenCalledWith(1, userData)
	})

	it('deleteUser returns deleted user', async () => {
		;(userRepo.deleteUser as jest.Mock).mockResolvedValue(mockUser)
		const user = await userService.deleteUser(1)
		expect(user).toEqual(mockUser)
		expect(userRepo.deleteUser).toHaveBeenCalledWith(1)
	})
})
