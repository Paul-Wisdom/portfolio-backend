import {Request, Response, Router} from 'express';
import { experienceMutationMiddleware, verifyLoginMiddleware } from '../middlewares';
import { ErrorMessage, NewExperience, Experience as ExperienceType, SuccessMessage} from '../types';
import Experience from '../models/experience';

const experienceRouter = Router();

experienceRouter.post('/', experienceMutationMiddleware, verifyLoginMiddleware, async (req: Request<unknown, unknown, NewExperience>, res: Response<ExperienceType>) => {
    const {employer, start, end, position, workType, responsibilities} = req.body;

    const experience =  new Experience({employer, start, end, position, workType, responsibilities});
    await experience.save();

    return res.json(experience);

});

experienceRouter.put('/:id', experienceMutationMiddleware, verifyLoginMiddleware, async (req: Request<{id: string}, unknown, NewExperience>, res: Response<ExperienceType | ErrorMessage>) => {
    const {employer, start, end, position, workType, responsibilities} = req.body;
    const id = req.params.id;

    const experience = await Experience.findByIdAndUpdate(id, {employer, start, end, position, workType, responsibilities});
    if(!experience) return res.status(404).send({error: {cause: 'Missing resource', message: 'Experience data not found'}})

    return res.json(experience)
});

experienceRouter.delete('/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage | ErrorMessage>) => {
    const id = req.params.id;

    await Experience.findByIdAndDelete(id);
    
    return res.json({ message: 'Experience deleted succcessfully' });
});

export default experienceRouter;