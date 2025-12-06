import {Request, Response, Router} from 'express';
import {  verifyLoginMiddleware, certificationMutationMiddleware } from '../middlewares';
import { ErrorMessage, SuccessMessage, Certification as CertificationType, NewCertification} from '../types';
import Certification from '../models/certification';

const certificationRouter = Router();

//TODO
//user photo here
//checks for existence before creating/ deleting and updating
certificationRouter.post('/photo', verifyLoginMiddleware, async(req, res) => {

});

certificationRouter.post('/', verifyLoginMiddleware, async (req: Request<unknown, unknown, NewCertification>, res: Response<CertificationType>) => {
    const {name, issuer} = req.body;

    const certification =  new Certification({name, issuer});
    await certification.save();

    return res.json(certification);

});

certificationRouter.put('/:id', certificationMutationMiddleware, verifyLoginMiddleware, async (req: Request<{id: string}, unknown, NewCertification>, res: Response<CertificationType | ErrorMessage>) => {
    const {name, issuer} = req.body;
    const id = req.params.id;

    const certification = await Certification.findByIdAndUpdate(id, {name, issuer});
    if(!certification) return res.status(404).send({error: {cause: 'Missing resource', message: 'Certification data not found'}})

    return res.json(certification)
});

certificationRouter.delete('/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage | ErrorMessage>) => {
    const id = req.params.id;

    await Certification.findByIdAndDelete(id);
    
    return res.json({ message: 'Certification deleted succcessfully' });
});


export default certificationRouter;