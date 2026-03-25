import dotenv from 'dotenv'

dotenv.config()

export const config = {
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 3001),
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
}
