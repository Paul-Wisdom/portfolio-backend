import {Request, Response, Router} from 'express';
import { technologyMutationMiddleware, verifyLoginMiddleware } from '../middlewares';
import { ErrorMessage, NewTechnology, SuccessMessage, Technology as TechnologyType } from '../types';
import Technology from '../models/technology';

const techRouter = Router();

techRouter.post('/', technologyMutationMiddleware, verifyLoginMiddleware, async (req: Request<unknown, unknown, NewTechnology>, res: Response<TechnologyType>) => {
    const {name, logo} = req.body;

    const technology =  new Technology({name, logo});
    await technology.save();

    return res.json(technology);

});

techRouter.put('/:id', technologyMutationMiddleware, verifyLoginMiddleware, async (req: Request<{id: string}, unknown, NewTechnology>, res: Response<TechnologyType | ErrorMessage>) => {
    const {name, logo} = req.body;
    const techId = req.params.id;

    const technology = await Technology.findByIdAndUpdate(techId, {name, logo});
    if(!technology) return res.status(404).send({error: {cause: 'Missing resource', message: 'Technology not found'}})

    return res.json(technology)
});

techRouter.delete('/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage | ErrorMessage>) => {
    const id = req.params.id;

    await Technology.findByIdAndDelete(id);
    
    return res.json({ message: 'Technology deleted succcessfully' });
});

export default techRouter;