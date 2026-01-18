import express, { Router } from 'express';
import { swaggerDocumentation } from '../customizers/swagger-documentation.customizer';

const apiv1Router: Router = express.Router();

apiv1Router.use(
    '/produtos',
    function (request, response, next) {
        response.json({"produtos":"Olá, Produto"});
    }  
);

export { apiv1Router }