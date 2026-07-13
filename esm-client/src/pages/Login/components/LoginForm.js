import { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Link,
    Stack,
    TextField,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { validateLogin } from "../../../utils/validations";

function LoginForm() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = ({ target }) => {
        const { name, value, checked, type } = target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validation = validateLogin(formData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        setErrors({});

        console.log("Valid Data", formData);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
        >
            <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
                error={Boolean(errors.email)}
                helperText={errors.email}
            />

            <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                margin="normal"
                slotProps={{
                    input: {
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton
                                    edge="end"
                                    onClick={togglePasswordVisibility}
                                >
                                    {showPassword ? (
                                        <VisibilityOff />
                                    ) : (
                                        <Visibility />
                                    )}
                                </IconButton>
                            </InputAdornment>
                        ),
                    },
                }}
                error={Boolean(errors.password)}
                helperText={errors.password}
            />

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mt={2}
            >
                <FormControlLabel
                    control={
                        <Checkbox
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                        />
                    }
                    label="Remember Me"
                />

                <Link
                    component="button"
                    underline="hover"
                >
                    Forgot Password?
                </Link>
            </Stack>

            <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3 }}
                type="submit"
            >
                Login
            </Button>
        </Box>
    );
}

export default LoginForm;