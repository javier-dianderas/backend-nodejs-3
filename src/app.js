import express from 'express';
import cors from 'cors';
import usersRouter from './routes/users.router.js';
import ordersRouter from './routes/orders.router.js';
import deliveriesRouter from './routes/deliveries.router.js';
import mocksRouter from "./routes/mocks.router.js";
import storesRouter from "./routes/stores.router.js";
import loggerRouter from "./routes/logger.router.js";
import { config } from './config/index.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { httpLogger } from './middlewares/httpLogger.js';
import swaggerSpec from './config/swagger.js';
import swaggerUi from "swagger-ui-express";
import helmet from "helmet";

const app = express();

app.use(helmet());
app.use(cors({
    origin: config.isProd ? config.clientUrl : true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(httpLogger);

app.use('/api/users', usersRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/deliveries', deliveriesRouter);
app.use('/api/stores', storesRouter);

if(!config.isProd) {
    app.use("/api/mocks", mocksRouter);
    app.use('/api/logger', loggerRouter);
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

app.get('/api/health', (req, res) => {
    res.json({ 
        status: "success",
        message: "API funcionando correctamente",
        environment: config.nodeEnv,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;