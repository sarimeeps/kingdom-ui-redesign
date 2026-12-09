import 'dotenv/config'
import { Pool } from 'pg'

let pool = null;

export function getPool() {
    if (pool === null){
        pool = new Pool({
            connectionString: process.env.DATABASE_URL,
        })
    }
    return pool;
}

