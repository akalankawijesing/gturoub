"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildApp = buildApp;
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const helmet_1 = __importDefault(require("@fastify/helmet"));
const routes_route_js_1 = require("./modules/routes/routes.route.js");
async function buildApp() {
    const app = (0, fastify_1.default)({
        logger: {
            level: "info",
            transport: process.env.NODE_ENV === "development"
                ? {
                    target: "pino-pretty",
                }
                : undefined,
        }
    });
    await app.register(cors_1.default);
    await app.register(helmet_1.default);
    await app.register(routes_route_js_1.routesModule);
    return app;
}
