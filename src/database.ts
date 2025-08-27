import { type Knex } from 'knex';
import setupKenex from 'knex';

const port = process.env.NODE_ENV === 'test' ? './db/test.db' : './db/app.db';

export const config: Knex.Config = {
    client: 'sqlite',
    connection: {
        filename: port,
    },
    useNullAsDefault: true,
    migrations: {
        extension: 'ts',
        directory: './db/migrations',
    },
};

export const knex = setupKenex(config);
