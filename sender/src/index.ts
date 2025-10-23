import dotenv from 'dotenv';
import express, {Request, Response} from 'express';
import {z} from 'zod';

import {signPayload} from './sign.js';

dotenv.config();

const app = express();
const port = 3002;

const envSchema = z.object({
    RECEIVER_URL: z.string().url() ,
    WEBHOOK_SECRET: z.string().min(10, 'WEBHOOK_SECRET must be at least 10 characters'),
  });

app.get("/send", async (_req: Request, res: Response) => {
    try{
        const {RECEIVER_URL: url, WEBHOOK_SECRET: secret} = envSchema.parse(process.env);

        const payload = {test: 'test'};

        const {signature, timestamp} = signPayload('demo', payload, secret);
        console.log("Sending webhook...");
        
        const webhookResponse = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Signature': signature,
                'X-timestamp': timestamp,
            },
            body: JSON.stringify(payload),
        });
        
        if (webhookResponse.ok) {
            res.json({ status: 'success', message: 'Webhook enviado y confirmado correctamente.' });
        } else {
            const errorBody = await webhookResponse.text();
            res.status(500).json({ 
                status: 'error', 
                message: `El servidor de webhook respondió con un error: ${webhookResponse.status}`,
                details: errorBody.substring(0, 100)
            });
        }

        }catch(error){
            res.status(500).json({error: (error as Error).message});
        }
    });


app.listen(port, () => {
    console.log("Webhook sender on port 3002");
})