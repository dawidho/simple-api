// This config is used by Prisma CLI because the Prisma schema doesn't declare datasource URLs.
// It matches the setup from the original repo.
import 'dotenv/config'
import { defineConfig } from 'prisma/config'

export default defineConfig({
	schema: 'prisma/schema.prisma',
	migrations: {
		path: 'prisma/migrations',
	},
	datasource: {
		url: process.env['DATABASE_URL'],
	},
})

