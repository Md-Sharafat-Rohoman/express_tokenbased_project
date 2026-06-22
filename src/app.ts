import express, { type Application, type Request, type Response } from "express";
import config from "./config";
import { initDB, pool } from "./db";
import { userRouter } from "./modules/user/user.route";
import { profileRouter } from "./modules/profile/profile.route";
import { authRouter } from "./modules/auth/auth.route";
const app: Application = express()

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));



app.get('/', (req: Request, res: Response) => {
    // res.send('Express Server Created')
    res.status(200).json({
        success: true,
        message: "Express Server Created",
        data: {}
    })
})
app.use('/api/users', userRouter);
app.use('/api/profile', profileRouter);
app.use('/api/auth', authRouter);



export default app;