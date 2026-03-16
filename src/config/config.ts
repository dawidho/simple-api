import { get } from 'env-var'
import * as dotenv from 'dotenv'

const nodeEnv = process.env.NODE_ENV || 'development'
let envFile = '.env'

if (nodeEnv === 'staging') {
	envFile = '.env.staging'
} else if (nodeEnv === 'production') {
	envFile = '.env.production'
}

const result = dotenv.config({ path: envFile })
if (result.error && (nodeEnv === 'staging' || nodeEnv === 'production')) {
	console.warn(`Warning: Could not load ${envFile}. Make sure the file exists.`)
}

export const config = {
	env: get('NODE_ENV').required().asString(),
	host: get('HOST').default('127.0.0.1').asString(),
	port: get('PORT').asIntPositive() || 3000,
}
