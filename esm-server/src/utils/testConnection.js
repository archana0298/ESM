import pool from "../config/db.js";

export const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("Database connection successful!");
        connection.release();
    } catch (error) {
        console.error("Database connection failed:", error);
        console.log(error.message);

        process.exit(1)
    }
};

export default testConnection;