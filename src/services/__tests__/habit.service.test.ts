import * as habitService from '../habit.service'
import * as habitRepo from '../../database/repository/habit.repository'

jest.mock('../../database/repository/habit.repository')

describe('habitService', () => {
	const sampleHabit = {
		id: 1,
		userId: 1,
		name: 'Test Habit',
		description: 'Test desc',
	}

	beforeEach(() => {
		jest.clearAllMocks()
	})

	it('should create a habit', async () => {
		;(habitRepo.createHabit as jest.Mock).mockResolvedValue({ ...sampleHabit, description: sampleHabit.description ?? null })
		const result = await habitService.createHabit(sampleHabit)
		expect(result).toEqual({ ...sampleHabit, description: sampleHabit.description ?? null })
		expect(habitRepo.createHabit).toHaveBeenCalledWith(sampleHabit)
	})

	it('should get user habits', async () => {
		;(habitRepo.findHabitsByUser as jest.Mock).mockResolvedValue([{ ...sampleHabit, description: sampleHabit.description ?? null }])
		const result = await habitService.getUserHabits(1)
		expect(result).toEqual([{ ...sampleHabit, description: sampleHabit.description ?? null }])
		expect(habitRepo.findHabitsByUser).toHaveBeenCalledWith(1)
	})

	it('should get habit by id', async () => {
		;(habitRepo.findHabitById as jest.Mock).mockResolvedValue({ ...sampleHabit, description: sampleHabit.description ?? null })
		const result = await habitService.getHabitById(1)
		expect(result).toEqual({ ...sampleHabit, description: sampleHabit.description ?? null })
		expect(habitRepo.findHabitById).toHaveBeenCalledWith(1)
	})

	it('should update habit', async () => {
		;(habitRepo.updateHabit as jest.Mock).mockResolvedValue({
			...sampleHabit,
			name: 'Updated',
			description: sampleHabit.description ?? null,
		})
		const result = await habitService.updateHabit(1, { name: 'Updated' })
		expect(result.name).toBe('Updated')
		expect(habitRepo.updateHabit).toHaveBeenCalledWith(1, { name: 'Updated' })
	})

	it('should delete habit', async () => {
		;(habitRepo.deleteHabit as jest.Mock).mockResolvedValue({ ...sampleHabit, description: sampleHabit.description ?? null })
		const result = await habitService.deleteHabit(1)
		expect(result).toEqual({ ...sampleHabit, description: sampleHabit.description ?? null })
		expect(habitRepo.deleteHabit).toHaveBeenCalledWith(1)
	})
})
