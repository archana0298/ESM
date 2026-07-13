import pool from "../config/db.js";

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
export const Login = async ({ email, password }) => {
    if (!email || !password) {
        return {
            success: false,
            statusCode: 400,
            message: "Email and passowrd is required"

        }
    }
    

    const [users] = await pool.execute(`select * from users where email=?`, [email]);
    const user = users[0];
console.log("Email :", email);
console.log("User :", user);
console.log("User ID :", user?.id);
    if (!user) {
        return {
            success: false,
            statusCode: 404,
            message: "User not found"
        }
    }

    if (user.satus == 'Active') {
        return {
            success: false,
            statusCode: 403,
            message: "User is inactive"
        }
    }
       const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );
    if (!isPasswordValid) {
        return {
            success: false,
            statusCode: 401,
            message: "Invalid credentials."
        };
    }

    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1h'
        }
    )
    await pool.execute(
        `UPDATE users SET updated_at=NOW() WHERE id= ?`, [user.id]
    )

    delete user.password;
    return {
        success: true,
        statusCode: 200,
        message: "Login successfull",
        token,
        data: user
    }
}