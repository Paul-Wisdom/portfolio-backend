import dotenv from 'dotenv';

dotenv.configDotenv();

export const PORT = process.env.PORT;
export const USER_PASSWORD = process.env.USER_PASSWORD;
export const USER_EMAIL = process.env.USER_EMAIL;
export const JWT_SECRET = process.env.JWT_SECRET as string