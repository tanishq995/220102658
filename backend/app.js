import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/shortUrlRoutes.js';
import loggingMiddleware from '../LoggingMiddlewares/loggingMiddleware.js';


dotenv.config();
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(loggingMiddleware);
app.use('/', routes);

export default app;
