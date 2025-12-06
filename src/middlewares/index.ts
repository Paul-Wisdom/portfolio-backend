import { NextFunction, Request, Response } from "express";
import { verifyJWT } from "../utils";

export const verifyLoginMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            
            if(token){
                const decodedToken = verifyJWT(token);
                req.body.userId = decodedToken.id;
                next();
            }
        }
        return res.status(400).send({error: 'missing bearer token'})
    } catch (error) {
        next(error)
    }
};


export * from './errorHandler';
export * from './requestValidators';