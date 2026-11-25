import mongoose from "mongoose";
import fs from "node:fs";
import path from "node:path";
import { MongoMemoryServer } from "mongodb-memory-server";

// const uri = process.env.MONGODB_URI;

// Configuración exclusiva para pruebas
process.env.NODE_ENV = "test";
process.env.PORT = "8081";
process.env.JWT_SECRET = "test_jwt_secret";
process.env.SHIPPING_API_KEY = "test_shipping_api_key";
process.env.UPLOADS_DIR = path.resolve("uploads/test");
process.env.LOGS_DIR = path.resolve("logs/test");

const mongoServer = await MongoMemoryServer.create();

process.env.MONGODB_URI = mongoServer.getUri("shipnow-test");

before(async () => {
    if(!process.env.MONGODB_URI) {
        throw new Error("Falta uri de mongo")        
    }
    await mongoose.connect(process.env.MONGODB_URI);
})

after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();

    try {
        fs.rmSync(process.env.UPLOADS_DIR, {
            recursive: true,
            force: true
        });
    } catch (error) {
        console.error("Error eliminando archivos:", error);
    } finally {
        await mongoServer.stop();
    }   
})