import {Request, Response, Router} from 'express';
import { ErrorMessage, LoginBody, User as Usertype } from '../types';
import User from '../models/user';
import { compare } from 'bcryptjs';
import { signJWT } from '../utils';
import { verifyLoginMiddleware, loginMiddleware } from '../middlewares';

const userRouter = Router();

userRouter.post('/login', loginMiddleware, async (req: Request<unknown, unknown, LoginBody>, res: Response) => {
    const {email, password} = req.body;

    const user = await User.findOne({email: email});

    if(user && (await compare(password, user.password))){
        const match = await compare(password, user.password);
        const token = signJWT({id: user.id});
        return res.json(token);
    }
    return res.status(400).send({message: 'Invalid email or password'});
    
});

userRouter.put('/about',verifyLoginMiddleware, async (req: Request<unknown, unknown, {about: string, id: string}>, res: Response<Usertype | ErrorMessage>) => {
    const about = req.body.about;

    if(!about || about === ''){
        return res.status(400).send({error: {cause: 'Missing fields', message: 'Missing About field'}});
    }else{
        const updatedUser = await User.findByIdAndUpdate(req.body.id, {about: about});
        if(updatedUser) return res.json(updatedUser);
    }
});

//TODO
//user photo here
//checks for existence before creating/ deleting and updating
userRouter.post('/profile-photo', verifyLoginMiddleware, async (req, res) => {

});

//TODO
//user resume here
//checks for existence before creating/ deleting and updating
userRouter.post('/resume', verifyLoginMiddleware, async (req, res) => {

});

//TODO
//edit to get all userInfo as a single returned object here
userRouter.get('/', async (req, res: Response<Usertype | ErrorMessage>) => {
    const [user] = await User.find({});

    if(!user) return res.status(404).send({error: {cause: 'Missing resource', message: 'User not found'}});

    return res.json(user);
});

export default userRouter;