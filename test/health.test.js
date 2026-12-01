import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";
import { describe, it } from "mocha";

describe("health testing", () => {

    it("validar service status", async () => {
        const response = await request(app).get("/api/health");

        expect(response.statusCode).to.equal(200);
        expect(response.body.status).to.equal("success");
        expect(response.body).to.have.property("environment");
        expect(response.body).to.have.property("uptime");
        expect(response.body).to.have.property("timestamp");
        
    });

});