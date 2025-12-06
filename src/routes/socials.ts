import {Request, Response, Router} from 'express';
import { socialMutationMiddleware, verifyLoginMiddleware } from '../middlewares';
import { ErrorMessage, NewSocial, Social as SocialType, SuccessMessage } from '../types';
import Social from '../models/social';

const socialRouter = Router();

socialRouter.post('/', socialMutationMiddleware, verifyLoginMiddleware, async (req: Request<unknown, unknown, NewSocial>, res: Response<SocialType>) => {
    const {name, media, mediaLogo, url} = req.body;

    const social =  new Social({name, media, mediaLogo, url});
    await social.save();

    return res.json(social);

});

socialRouter.put('/:id', socialMutationMiddleware, verifyLoginMiddleware, async (req: Request<{id: string}, unknown, NewSocial>, res: Response<SocialType | ErrorMessage>) => {
    const {name, media, mediaLogo, url} = req.body;
    const id = req.params.id;

    const social = await Social.findByIdAndUpdate(id, {name, media, mediaLogo, url});
    if(!social) return res.status(404).send({error: {cause: 'Missing resource', message: 'Social data not found'}})

    return res.json(social)
});

socialRouter.delete('/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage | ErrorMessage>) => {
    const id = req.params.id;

    await Social.findByIdAndDelete(id);
    
    return res.json({ message: 'Social data deleted succcessfully' });
});

export default socialRouter;