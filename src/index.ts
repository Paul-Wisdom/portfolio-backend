import express from 'express'
import { PORT } from './config';


const app = express();

app.use(express.json());

app.get('/hello', (req, res) => {
    res.send({message: 'hello world'})
});


app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});