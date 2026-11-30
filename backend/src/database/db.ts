import { Pool } from 'pg';

export const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "probabilidadesdb",
    password: "Rcc16070082",
    port: 5432,
});