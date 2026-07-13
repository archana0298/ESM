import * as authService from "../services/authService.js";

export const Login = async (req, res) => {
    try {
        const result = await authService.Login(req.body);
        return res.status(result.statusCode).json({
            success: result.success,
            message: result.message,
            data: result.data,
            token: result.token
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}