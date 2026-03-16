// Response formatter for Habit
import { HabitDto } from '../../dtos/habit.dto'

export function habitResponse(habit: HabitDto) {
	return {
		id: habit.id,
		userId: habit.userId,
		name: habit.name,
		description: habit.description,
	}
}
