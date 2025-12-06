import { NextFunction, Request, Response } from "express";
import { parseCertificationMutationBody, parseExperienceMutationBody, parseLinkMutationBody, parseLoginBody, parseProjectMutationBody, parseSocialMutationBody, parseTechMutationBody } from "../utils";

export const loginMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseLoginBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};

export const technologyMutationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseTechMutationBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};

export const socialMutationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseSocialMutationBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};

export const experienceMutationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseExperienceMutationBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};

export const projectMutationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseProjectMutationBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};

export const linkMutationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseLinkMutationBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};

export const certificationMutationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try{
        parseCertificationMutationBody(req.body);
        next();
    }catch(e){
        next(e);
    }
};