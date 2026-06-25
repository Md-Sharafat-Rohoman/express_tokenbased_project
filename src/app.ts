import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Application, type Request, type Response } from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";
import logger from "./middleware/logger";
import { authRouter } from "./modules/auth/auth.route";
import { profileRouter } from "./modules/profile/profile.route";
import { userRouter } from "./modules/user/user.route";


const app: Application = express()

app.use(cookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: 'http://localhost:5000'
}));

app.use(logger);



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

app.use(globalErrorHandler);

export default app;