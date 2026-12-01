import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import { config } from "./index.js";
import fs from "node:fs/promises";

await fs.mkdir(config.logsDir, { recursive: true });

const customLevels = {
    levels: {
        fatal: 0,
        error: 1,
        warning: 2,
        info: 3,
        http: 4,
        debug: 5
    },
    colors: {
        fatal: "magenta",
        error: "red",
        warning: "yellow",
        info: "green",
        http: "cyan",
        debug: "blue"
    }
};

winston.addColors(customLevels.colors);

const logFormat = winston.format.printf(({ timestamp, level, message}) => {
    return `${timestamp} [${level}] ${message}`;
})

const transports = [
    new DailyRotateFile({
        filename: `${config.logsDir}/combined-%DATE%.log`,
        datePattern: "YYYY-MM-DD",
        maxFiles: "14d",
        maxSize: "10m",
        format: logFormat
    }),
    new DailyRotateFile({
        filename: `${config.logsDir}/errors-%DATE%.log`,
        level: "error",
        datePattern: "YYYY-MM-DD",
        maxFiles: "14d",
        maxSize: "10m",
        format: logFormat
    })
];

if(!config.isProd) {
    transports.push(
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize({ all: true }),
                logFormat
            )
        })
    );
}

const logger = winston.createLogger({
    levels: customLevels.levels,
    level: config.isProd ? config.loggerLevel : "debug",
    format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss"})
    ),
    transports
});

export default logger;