const { app } = require('@azure/functions');
const sql = require('mssql');

app.http('GetRecords', {
    methods: ['GET'],
    authLevel: 'anonymous',

    handler: async (request, context) => {

        let pool;

        try {

            const config = {
                server: '4BSTMZ3',
                database: process.env.SQL_DATABASE,
                user: process.env.SQL_USERNAME,
                password: process.env.SQL_PASSWORD,

                options: {
                    instanceName: 'SQLEXPRESS',
                    encrypt: true,
                    trustServerCertificate: true
                }
            };

            pool = await sql.connect(config);

            const result = await pool
                .request()
                .query('SELECT * FROM Customer1');

            return {
                status: 200,
                jsonBody: result.recordset
            };

        } catch (error) {

            context.log(error);

            return {
                status: 500,
                body: error.message
            };

        } finally {

            if (pool) {
                await pool.close();
            }
        }
    }
});