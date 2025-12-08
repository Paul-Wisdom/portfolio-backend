import dotenv from 'dotenv';

dotenv.configDotenv();

export const PORT = process.env.PORT;
export const USER_PASSWORD = process.env.USER_PASSWORD as string;
export const USER_EMAIL = process.env.USER_EMAIL as string;
export const JWT_SECRET = process.env.JWT_SECRET as string
export const CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET
export const CLOUD_KEY = process.env.CLOUD_KEY
export const CLOUD_NAME = process.env.CLOUD_NAME
export const MONGO_URL = process.env.MONGO_URL as string