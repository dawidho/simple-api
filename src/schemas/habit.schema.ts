// Schema for Habit validation
import { z } from 'zod'

export const HabitSchema = z.object({
	userId: z.number(),
	name: z.string().min(1),
	description: z.string().optional(),
})

export type HabitInput = z.infer<typeof HabitSchema>
