import express from 'express'
import { MONGO_URL, PORT } from './config';
import { InvalidRouteErrorHandlerMiddleware, JWTErrorHandlerMiddleware, MulterErrorHandlerMiddleware, ZodErrorHandlerMiddleware } from './middlewares';
import userRouter from './routes/user';
import projectRouter from './routes/projects';
import techRouter from './routes/technologies';
import experienceRouter from './routes/experience';
import socialRouter from './routes/socials';
import certificationRouter from './routes/certifications';
import { connect } from 'mongoose';
import { setUpUser } from './utils';

//connect to db
const app = express();

app.use(express.json());

app.get('/hello', (req, res) => {
    res.send({ message: 'hello world' })
});


app.use('/api/user', userRouter);
app.use('/api/projects', projectRouter);
app.use('/api/technologies', techRouter);
app.use('/api/experiences', experienceRouter);
app.use('/api/socials', socialRouter);
app.use('/api/certifications', certificationRouter);
app.use(JWTErrorHandlerMiddleware);
app.use(ZodErrorHandlerMiddleware);
app.use(MulterErrorHandlerMiddleware);
app.use(InvalidRouteErrorHandlerMiddleware);

connect(MONGO_URL).then(async () => {
    console.log('connected to db');
    await setUpUser()
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
}).catch((e) => {
    console.log(e);
})
