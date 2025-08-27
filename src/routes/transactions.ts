import { type FastifyInstance } from 'fastify';
import crypto from 'node:crypto';
import { z } from 'zod';
import { knex } from '../database.ts';
import { checkSessionIdExists } from '../middlewares/check-session-id-exists.ts';

export async function transactionsRoutes(app: FastifyInstance) {
    app.get('/', { preHandler: [checkSessionIdExists] }, async (request) => {
        const { session_id } = request.cookies;

        const transactions = await knex('transactions')
            .select()
            .where({ session_id });

        return { transactions };
    });

    app.get('/:id', { preHandler: [checkSessionIdExists] }, async (request) => {
        const { session_id } = request.cookies;

        const getTransactionParamsSchema = z.object({
            id: z.uuid(),
        });
        const { id } = getTransactionParamsSchema.parse(request.params);

        const transaction = await knex('transactions')
            .select()
            .where({ id, session_id })
            .first();

        return { transaction };
    });

    app.get(
        '/summary',
        { preHandler: [checkSessionIdExists] },
        async (request) => {
            const { session_id } = request.cookies;

            const summary = await knex('transactions')
                .sum('amount', {
                    as: 'amount',
                })
                .where({ session_id })
                .first();

            return { summary };
        }
    );

    app.post('/', async (request, reply) => {
        const createTransactionBodySchema = z.object({
            title: z.string(),
            amount: z.number(),
            type: z.enum(['credit', 'debit']),
        });
        const { amount, title, type } = createTransactionBodySchema.parse(
            request.body
        );

        let session_id = request.cookies.session_id;

        if (!session_id) {
            session_id = crypto.randomUUID();

            reply.cookie('session_id', session_id, {
                path: '/',
                maxAge: 60 * 60 * 24 * 7, // 7 days
            });
        }

        await knex('transactions').insert({
            id: crypto.randomUUID(),
            title,
            amount: type === 'credit' ? amount : amount * -1,
            session_id,
        });

        return reply.status(201).send();
    });
}
