import bcrypt from "bcrypt";
import { pool } from "../../db";
import type { IUser } from "./user.interface";

const createUserIntoDB = async (payLoad: IUser) => {
    const { name, email, password, age, role } = payLoad;
    const hashPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(`
        INSERT INTO users (name,email,password,age,role) VALUES($1,$2,$3,$4,COALESCE($5,'user')) RETURNING *
        `, [name, email, hashPassword, age, role])
    delete result.rows[0].password;
    return result;
}


const getAllUsersIntoDB = async () => {
    const result = await pool.query(`
            SELECT * FROM users
            `)
    // const userWithoutPassword = result.rows.map((user: any) => {
    //     const { password, ...userWithoutPassword } = user;
    //     return userWithoutPassword
    // })
    const userWithoutPassword = result.rows.map(({ password, ...userWithoutPassword }) => {
        return userWithoutPassword
    })
    return userWithoutPassword
}


const getSingleUserIntoDB = async (id: string) => {
    const result = await pool.query(`
                SELECT * FROM users WHERE id=$1
            `, [id])
    delete result.rows[0].password
    return result;
}
const updateUserIntoDB = async (payLoad: IUser, id: string) => {
    const { name, password, age, is_active } = payLoad;

    const result = await pool.query(`
            UPDATE users SET 
            name=COALESCE($1,name),
            password=COALESCE($2,password),
            age=COALESCE($3,age),
            is_active= COALESCE($4,is_active)
            WHERE id=$5 RETURNING *
            `, [name, password, age, is_active, id])
    delete result.rows[0].password;
    return result;
}
const deleteUserIntoDB = async (id: string) => {
    const result = await pool.query(`
            DELETE FROM users WHERE id=$1 RETURNING * 
            `, [id])
    delete result.rows[0].password;
    return result;
}


export const userService = {
    createUserIntoDB,
    getAllUsersIntoDB,
    getSingleUserIntoDB,
    updateUserIntoDB,
    deleteUserIntoDB
}