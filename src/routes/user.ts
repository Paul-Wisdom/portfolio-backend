import {Request, Response, Router} from 'express';
import { ErrorMessage, Link, LoginBody, Technology as TechnologyType, UserProfile, User as Usertype } from '../types';
import User from '../models/user';
import { compare } from 'bcryptjs';
import { signJWT } from '../utils';
import { verifyLoginMiddleware, loginMiddleware } from '../middlewares';
import Technology  from '../models/technology';
import Social from '../models/social';
import Project from '../models/project';
import Experience from '../models/experience';
import Certification from '../models/certification';
import { upload } from '../middlewares/multer';
import fileUpload from '../services/fileUploadService';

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

userRouter.post('/about',verifyLoginMiddleware, async (req: Request<unknown, unknown, { about: string }> & { user?: { id: string } }, res: Response<Usertype | ErrorMessage>) => {
    const about = req.body.about;

    if(!about || about === ''){
        return res.status(400).send({error: {cause: 'Missing fields', message: 'Missing About field'}});
    }else{
        const updatedUser = await User.findByIdAndUpdate(req.user!.id, {about: about}).select('email about profilePhoto resume').lean();
        if(updatedUser) return res.json(updatedUser);
    }
});

//TODO
//user photo here
//checks for existence before creating/ deleting and updating
userRouter.post('/profile-photo', verifyLoginMiddleware, upload.single('file'), async (req, res, next) => {
try {
        const [user] = await User.find({});
        if (!req.file) {
            return res.status(400).send({ error: { cause: 'Bad Request', message: 'file not uploaded' } })
        } 
        else if(!user){
            return res.status(404).send({ error: { cause: 'Missing resource', message: 'User data not found' } })
        }
        else {
            console.log(req.file.filename)
            const uplodedFileInfo = await fileUpload({fileBuffer: req.file.buffer, publicId :`profile_${user.id}`, resource_type: 'image'});
            const updatedUser = await user.updateOne({profilePhoto: uplodedFileInfo.url});

            return res.json(updatedUser)
        }
    } catch (e) {
        next(e)
    }
});

//TODO
//user resume here
//checks for existence before creating/ deleting and updating
userRouter.post('/resume', verifyLoginMiddleware, upload.single('file'), async (req, res, next) => {
try {
        const [user] = await User.find({});
        if (!req.file) {
            return res.status(400).send({ error: { cause: 'Bad Request', message: 'file not uploaded' } })
        } 
        else if(!user){
            return res.status(404).send({ error: { cause: 'Missing resource', message: 'User data not found' } })
        }
        else {

            const uplodedFileInfo = await fileUpload({fileBuffer: req.file.buffer, publicId :`resume`, resource_type: 'raw'});
            const updatedUser = await user.updateOne({resume: uplodedFileInfo.url});

            return res.json(updatedUser)
        }
    } catch (e) {
        next(e)
    }
});

//TODO
//edit line 63 types later
userRouter.get('/', async (req, res: Response<UserProfile | ErrorMessage>) => {
    const [user] = await User.find({});
    let userProfile: UserProfile; 
    if(!user) return res.status(404).send({error: {cause: 'Missing resource', message: 'User not found'}});

    const technologies = await Technology.find({});
    const socials = await Social.find({})
    const projects = await Project.find({}).populate<{links: Link[], technologies: TechnologyType[]}>(['links', 'technologies']);
    const experiences = await Experience.find({});
    const certifications = await Certification.find({})

    const {email, resume, profilePhoto, about} = user
    userProfile = {resume, email, profilePhoto, about, technologies, socials, projects, experiences, certifications}
    return res.json(userProfile);
});

export default userRouter;