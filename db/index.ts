import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as applicationSchema from './schema/application';

export const db = drizzle(process.env.DATABASE_URL!, {
    schema: applicationSchema,
});

export * from './schema/application';