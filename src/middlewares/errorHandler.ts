import { NextFunction, Request, Response } from "express";
import { JsonWebTokenError } from "jsonwebtoken";
import { ZodError } from "zod";

export const ZodErrorHandlerMiddleware = (error: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (error instanceof ZodError) {
        console.log(error);
        res.status(400).send({ error: {cause: error.cause, message: error.message} });
    } else {
        next(error);
    }
};

export const JWTErrorHandlerMiddleware = (error: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (error instanceof JsonWebTokenError) {
        console.log(error);
        res.status(400).send({ error: {cause: error.cause, message: error.message} });
    } else {
        next(error);
    }
};