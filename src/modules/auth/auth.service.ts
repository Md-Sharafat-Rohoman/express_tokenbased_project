import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../db";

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
        is_active: user.is_active,
        email: user.email
    }

    const accessToken = jwt.sign(jwtPayLoad, config.secret as string, { expiresIn: "1d" });
    return { accessToken };

}

export const authService = {
    loginUserIntoDB
}