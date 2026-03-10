"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routesModule = routesModule;
async function routesModule(app) {
    app.get('/routes/:id', async (req, reply) => {
        const { id } = req.params;
        return {
            route_id: id,
            status: 'ok'
        };
    });
}
