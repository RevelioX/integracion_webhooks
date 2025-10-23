import {Router, Request, Response} from 'express';
import {verifySignature} from '../services/verify.js';

export const webhooksRouter = Router();

webhooksRouter.post("/:provider", async (req:  Request, res: Response) => {
    const provider = req.params.provider;
    const signature = req.header('X-Signature') || '';
    const timestamp = req.header('X-timestamp') || '';
    const payload = req.body;

    console.log(provider);
    console.log(signature);
    console.log(timestamp);
    console.log(payload);:

    if(timestamp == ''){
        res.status(400).json({"error": "Se requiere timestamp en el header"});
    }

    try{
        verifySignature(provider, signature, timestamp, payload)
    } catch (error){
        console.log("Fallo.")
        return res.status(401).json({error: (error as Error).message});
    }

    console.log("Webhook recibido: ", payload);        
    res.status(200).send('Webhook signature verified.');
})