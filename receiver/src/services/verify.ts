import crypto from 'crypto';
import { z } from 'zod';

const payloadSchema = z.object({
    test: z.string(),
  });
  
  export const verifySignature = (
    provider: string,
    signature: string,
    timestamp: string,
    payload: unknown,
  ) => {
    if (!process.env.WEBHOOK_SECRET) {
      console.log("Webhook_secret mal")
      throw new Error('WEBHOOK_SECRET is not configured');
    }
  
    const timestampMs = Number(timestamp);
    if (Number.isNaN(timestampMs) || Date.now() - timestampMs > 5 * 60 * 1000) {
      console.log("Timestamp erronea")
      throw new Error('Request expired');
    }
  
    const serialized = JSON.stringify(payload);
    const expected = crypto
      .createHmac('sha256', `${process.env.WEBHOOK_SECRET}:${provider}`)
      .update(timestamp + serialized)
      .digest('hex');

    console.log("Expected: " + expected);
  
    const providedBuffer = Buffer.from(signature, 'hex');
    const expectedBuffer = Buffer.from(expected, 'hex');
  
    if (providedBuffer.length !== expectedBuffer.length) {
      console.log("Invalid length")
      throw new Error('Invalid signature length');
    }
  
    if (!crypto.timingSafeEqual(providedBuffer, expectedBuffer)) {
      console.log("Invalid Signature")
      throw new Error('Invalid signature');
    }
  
    payloadSchema.parse(payload);
  };