import { Box, Container, Paper } from "@mui/material";
import LoginHeader from "./components/LoginHeader";
import LoginForm from "./components/LoginForm";

function Login() {
  console.log("Login page rendered");
  return (
    <>
    <Container maxWidth="sm">
      <Box sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}>
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <LoginHeader />
          <LoginForm />
        </Paper>
      </Box>
    </Container>
    </>
    );
}

export default Login;