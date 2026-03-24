import express from 'express';
import dotenv from 'dotenv'
import { userRouter } from './routes/userRoute.js';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/users',userRouter)

app.listen(process.env.PORT,()=>{
    console.log('Corriendo en puerto: ' + process.env.PORT)
})