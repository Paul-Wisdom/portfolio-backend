import { Request, Response, Router } from 'express';
import { linkMutationMiddleware, projectMutationMiddleware, verifyLoginMiddleware } from '../middlewares';
import { NewProject, ErrorMessage, Project as ProjectType, SuccessMessage, NewLink, Link as LinkType } from '../types';
import Project from '../models/project';
import { Schema } from 'mongoose';
import Link from '../models/link';

const projectRouter = Router();


projectRouter.post('/links', linkMutationMiddleware, verifyLoginMiddleware, async (req: Request<unknown, unknown, NewLink>, res: Response<LinkType>) => {
    const { name, url } = req.body;

    const link = new Link({ name, url });
    await link.save();

    return res.json(link);
});

projectRouter.put('/links/:id', linkMutationMiddleware, verifyLoginMiddleware, async (req: Request<{ id: string }, unknown, NewLink>, res: Response<LinkType | ErrorMessage>) => {
    const { name, url } = req.body;
    const linkId = req.params.id;

    const link = await Link.findByIdAndUpdate(linkId, { name, url });
    if (!link) return res.status(404).send({ error: { cause: 'Missing resource', message: 'Link not found' } });

    return res.json(link);
});

projectRouter.delete('/links/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage | ErrorMessage>) => {
    const linkId = req.params.id;

    await Link.findByIdAndDelete(linkId);
    
    return res.json({ message: 'Link deleted succcessfully' });
});

projectRouter.post('/', projectMutationMiddleware, verifyLoginMiddleware, async (req: Request<unknown, unknown, NewProject>, res: Response<ProjectType>) => {
    const { name, description, projectType, technologies } = req.body;

    const updatedTechnologies = technologies.map(t => new Schema.ObjectId(t))
    const project = new Project({ name, description, projectType, technologies: updatedTechnologies, links: [] });
    await project.save();

    return res.json(project);
});

projectRouter.put('/:id', projectMutationMiddleware, verifyLoginMiddleware, async (req: Request<{ id: string }, unknown, NewProject>, res: Response<ProjectType | ErrorMessage>) => {
    const { name, description, projectType, technologies } = req.body;

    const projectId = req.params.id;

    const updatedTechnologies = technologies.map(t => new Schema.ObjectId(t));
    const project = await Project.findByIdAndUpdate(projectId, { name, description, projectType, technologies: updatedTechnologies });
    if (!project) return res.status(404).send({ error: { cause: 'Missing resource', message: 'Project not found' } });

    return res.json(project);
});


projectRouter.delete('/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage>) => {
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    if (project) {
        await Promise.all(project.links.map(l => Link.findByIdAndDelete(l._id)));
        await project.deleteOne();
    }

    return res.json({ message: 'Project deleted succcessfully' });
});

export default projectRouter;