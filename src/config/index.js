import dotenv from "dotenv";

dotenv.config();

const requiredEnvVars = [
    "NODE_ENV",
    "PORT",
    "MONGODB_URI",
    "JWT_SECRET",
    "SHIPPING_API_KEY",
    "UPLOADS_DIR",
    "LOGS_DIR"
];

for (const envVar of requiredEnvVars) {
    if(!process.env[envVar]) {
        const error = new Error(`Variable de entorno requerida no definida: ${envVar}`);
        error.statusCode = 500;
        throw error;
    }
}

export const config = {
    port: Number(process.env.PORT),
    nodeEnv: process.env.NODE_ENV,
    isProd: process.env.NODE_ENV === "production",
    mongoDbUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    shippingApiKey: process.env.SHIPPING_API_KEY,
    loggerLevel: process.env.LOGGER_LEVEL,
    clientUrl: process.env.CLIENT_URL,
    uploadsDir: process.env.UPLOADS_DIR,
    logsDir: process.env.LOGS_DIR
}