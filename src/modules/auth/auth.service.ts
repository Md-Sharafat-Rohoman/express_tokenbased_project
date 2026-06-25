import bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../db";

const registerUserIntoDB = async (payLoad: any) => {
    const { name, email, password, is_active, age } = payLoad;
    // console.log({ name, email, password, is_active })
    const hashPassword = await bcrypt.hash(password, 10);
    // console.log(hashPassword)
    const result = await pool.query(`
        INSErT INTO users(name,email,password,is_active,age) VALUES($1,$2,$3,$4,$5) RETURNING *
        `, [name, email, hashPassword, is_active, age])
    delete result.rows[0].password;
    console.log(result);
    return result.rows[0]
}

const loginUserIntoDB = async (payLoad: { email: string, password: string }) => {
    const { email, password } = payLoad;
    // check if the user exists
    // compare the password
    // generate token
    const userData = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email])
    const user = userData.rows[0];

    if (userData.rows.length === 0) {
        throw new Error("Invalid credentials");
    }
    console.log(user)
    const matchPassword = await bcrypt.compare(password, user.password)
    if (!matchPassword) {
        throw new Error("Invalid credentials")
    }
    console.log(matchPassword)

    // token generated
    const jwtPayLoad = {
        id: user.id,
        name: user.name,
        role: user.role,
        is_active: user.is_active,
        email: user.email
    }

    const accessToken = jwt.sign(jwtPayLoad, config.secret as string, { expiresIn: "1d" });

    const refreshToken = jwt.sign(jwtPayLoad, config.refresh_secret as string, { expiresIn: "1d" });



    return { accessToken, refreshToken };

}
const generateRefreshToken = async (token: string) => {
    if (!token) {
        throw new Error("Unauthorized")
    }
    const decoded = jwt.verify(token as string, config.refresh_secret as string) as JwtPayload
    const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1
            `, [decoded.email]);
    const user = userData.rows[0];
    if (userData.rows.length === 0) {
        throw new Error("User not found")
    }
    if (!user?.is_active) {
        throw new Error("Forbidden");
    }

    const jwtPayLoad = {
        id: user.id,
        name: user.name,
        role: user.role,
        is_active: user.is_active,
        email: user.email
    }

    const accessToken = jwt.sign(jwtPayLoad, config.secret as string, { expiresIn: "1d" });
    return { accessToken };
}

export const authService = {
    registerUserIntoDB,
    loginUserIntoDB,
    generateRefreshToken
}