import express, {Request, Response} from 'express';
import dotenv from 'dotenv';
import { webhooksRouter } from './routes/webhooksRouter.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(webhooksRouter);

app.listen(3001, () => {
    console.log("RECEIVER FUNCIONANDO!")
})