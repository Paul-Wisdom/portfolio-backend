import { NextFunction, Request, Response } from "express";
import { verifyJWT } from "../utils";

interface AuthRequest extends Request {
    user?: {
        id: string;
        [key: string]: any;
    };
}

export const verifyLoginMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ error: 'Missing or invalid authorization header' });
            return;
        }
        const token = authHeader.substring(7);
        if (!token) return res.status(400).send({ error: 'missing bearer token' });
        const decodedToken = verifyJWT(token);
        req.user = {
            id: decodedToken.id
        }
        next();


    } catch (error) {
        next(error)
    }
};


export * from './errorHandler';
export * from './requestValidators';