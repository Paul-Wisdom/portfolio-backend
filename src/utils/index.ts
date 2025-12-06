import { JWT_SECRET } from "../config";
import { certificationMutationSchema, experienceMutationSchema, linkMutationSchema, loginSchema, projectMutationSchema, socialMutationSchema, technologyMutationSchema } from "./zodSchema";
import jwt from 'jsonwebtoken';

export const signJWT = (payload: jwt.JwtPayload) => jwt.sign(payload, JWT_SECRET, {expiresIn: '1h'});

export const verifyJWT = (token: string) => {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded as jwt.JwtPayload;
}
export const parseLoginBody = (object: unknown) => loginSchema.parse(object);

export const parseTechMutationBody = (object: unknown) => technologyMutationSchema.parse(object);

export const parseSocialMutationBody = (object: unknown) => socialMutationSchema.parse(object);

export const parseExperienceMutationBody = (object: unknown) => experienceMutationSchema.parse(object);

export const parseProjectMutationBody = (object: unknown) => projectMutationSchema.parse(object);

export const parseLinkMutationBody = (object: unknown) => linkMutationSchema.parse(object);

export const parseCertificationMutationBody = (object: unknown) => certificationMutationSchema.parse(object);