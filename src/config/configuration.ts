export default () => ({
    port: parseInt(process.env.PORT || '3000', 10),
    database: {
        uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/chuks_kitchen',
    },
    smtp: {
        host: (process.env.SMTP_HOST as string) || 'localhost',
        port: parseInt((process.env.SMTP_PORT as string) || '587', 10),
        user: (process.env.SMTP_USER as string) || '',
        pass: (process.env.SMTP_PASS as string) || '',
        from: (process.env.SMTP_FROM as string) || 'noreply@chukskitchen.com',
    },
});
