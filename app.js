import express from 'express';
import user_routes from './routes/user.routes.js';
import index_routes from './routes/index.routes.js';
import {body, validationResult} from 'express-validator';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

dotenv.config();
connectDB();

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

app.use('/', index_routes);
app.use('/user', user_routes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
