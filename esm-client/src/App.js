import { Button, Typography, Container } from "@mui/material";

function App() {
  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">
        Employee Management System
      </Typography>

      <Button
        variant="contained"
        color="warning"
        sx={{ mt: 2 }}
      >
        Login
      </Button>
    </Container>
  );
}

export default App;