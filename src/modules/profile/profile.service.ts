import { pool } from "../../db";

const createProfileIntoDB = async (payLoad: any) => {
    const { user_id, bio, address, phone, gender } = payLoad;
    const user = await pool.query(`
        SELECT * FROM users WHERE id=$1
        `, [user_id])
    console.log(user);
    if (user.rows.length === 0) {
        throw new Error("User not exists");
    }

    const result = await pool.query(`
        INSERT INTO profile(user_id,bio,address,phone,gender) VALUES($1,$2,$3,$4,$5) RETURNING *
        `, [user_id, bio, address, phone, gender])
    return result
}
const getAllProfileIntoDB = async () => {
    const profile = await pool.query(`
        SELECT * FROM profile
        `)
    return profile.rows
}
const getSingleProfileIntoDB = async (id: string) => {
    const result = await pool.query(`
        SELECT * FROM profile WHERE id=$1
        `, [id]);
    return result
}
const updateProfileIntoDB = async (payLoad: any, id: string) => {
    const { bio, address, phone, gender } = payLoad;
    const result = await pool.query(`
        UPDATE profile SET
        bio=COALESCE($1,bio),
        address=COALESCE($2,address),
        phone=COALESCE($3,phone),
        gender=COALESCE($4,gender)

        WHERE id=$5 RETURNING *
        
        `, [bio, address, phone, gender, id])
    return result;
}
const deleteProfileIntoDB = async (id: string) => {
    const result = await pool.query(`
        DELETE FROM profile WHERE id=$1 RETURNING *
        `, [id])
    return result;
}

export const profileService = {
    createProfileIntoDB,
    getAllProfileIntoDB,
    getSingleProfileIntoDB,
    updateProfileIntoDB,
    deleteProfileIntoDB
}