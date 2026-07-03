import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

function MainLayout() {
  return (
    <Box>
      <h2>Navbar</h2>

      <h3>Sidebar</h3>

      <Outlet />
    </Box>
  );
}

export default MainLayout;