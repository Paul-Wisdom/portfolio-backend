import { hash } from "bcryptjs";
import { JWT_SECRET, USER_EMAIL, USER_PASSWORD } from "../config";
import User from "../models/user";
import { certificationMutationSchema, experienceMutationSchema, linkMutationSchema, loginSchema, projectMutationSchema, socialMutationSchema, technologyMutationSchema } from "./zodSchema";
import jwt from 'jsonwebtoken';

export const signJWT = (payload: jwt.JwtPayload) => jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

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

export const setUpUser = async () => {
    let [user] = await User.find({})

    if (!user) {
        const passwordhash = await hash(USER_PASSWORD, 7);
        const newUser = new User({ email: USER_EMAIL, password: passwordhash });

        user = await newUser.save();
    }

    console.log(user)


}