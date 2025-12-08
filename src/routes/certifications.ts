import { Request, Response, Router } from 'express';
import { verifyLoginMiddleware, certificationMutationMiddleware } from '../middlewares';
import { ErrorMessage, SuccessMessage, Certification as CertificationType, NewCertification } from '../types';
import Certification from '../models/certification';
import { upload } from '../middlewares/multer';
import fileUpload from '../services/fileUploadService';

const certificationRouter = Router();

//TODO
//user photo here
//checks for existence before creating/ deleting and updating
certificationRouter.post('/photo/:id', verifyLoginMiddleware, upload.single('file'), async (req, res, next) => {
    try {
        const id = req.params.id

        const certification = await Certification.findById(id);
        if (!req.file) {
            return res.status(400).send({ error: { cause: 'Bad Request', message: 'file not uploaded' } })
        } 
        else if(!certification){
            return res.status(404).send({ error: { cause: 'Missing resource', message: 'Certification data not found' } })
        }
        else {

            const uplodedFileInfo = await fileUpload({fileBuffer: req.file.buffer, publicId :`certification_${certification.id}`, resource_type: 'image'});
            const updatedCert = await certification.updateOne({photo: uplodedFileInfo.url});

            return res.json(updatedCert)
        }
    } catch (e) {
        next(e)
    }

});

certificationRouter.post('/', verifyLoginMiddleware, async (req: Request<unknown, unknown, NewCertification>, res: Response<CertificationType>) => {
    const { name, issuer } = req.body;

    const certification = new Certification({ name, issuer });
    await certification.save();

    return res.json(certification);

});

certificationRouter.put('/:id', certificationMutationMiddleware, verifyLoginMiddleware, async (req: Request<{ id: string }, unknown, NewCertification>, res: Response<CertificationType | ErrorMessage>) => {
    const { name, issuer } = req.body;
    const id = req.params.id;

    const certification = await Certification.findByIdAndUpdate(id, { name, issuer });
    if (!certification) return res.status(404).send({ error: { cause: 'Missing resource', message: 'Certification data not found' } })

    return res.json(certification)
});

certificationRouter.delete('/:id', verifyLoginMiddleware, async (req: Request<{ id: string }>, res: Response<SuccessMessage | ErrorMessage>) => {
    const id = req.params.id;

    await Certification.findByIdAndDelete(id);

    return res.json({ message: 'Certification deleted succcessfully' });
});


export default certificationRouter;