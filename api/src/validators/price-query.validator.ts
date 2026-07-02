import { validator } from 'hono/validator';
import * as z from 'zod';

const priceQuerySchema = z.object({
    location: z.string(),
    start: z.string().optional(),
    end: z.string().optional(),
    market: z.string().optional(),
    components: z.boolean().optional(),
  })

  const isInvalidDate = (date: string) => {
    const dateObj = new Date(date);
    return isNaN(dateObj.getTime());
  }

  export const priceQueryValidator = validator('query', (value, c) => {
      const parsed = priceQuerySchema.safeParse(value)
      if (!parsed.success) {
        return c.json({ error: 'Invalid query parameters' }, 400);
      }

      // validate start and end are ISO
      if (parsed.data.start && isInvalidDate(parsed.data.start)) {
        return c.json({ error: 'Invalid start date' }, 400);
      }
      if (parsed.data.end && isInvalidDate(parsed.data.end)) {
        return c.json({ error: 'Invalid end date' }, 400);
      }
      return parsed.data;
  });