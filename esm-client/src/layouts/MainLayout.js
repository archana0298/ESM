import { Outlet } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";
import Navbar from "../components/layout/Navbar/Navbar";
import Sidebar from "../components/layout/Sidebar/Sidebar"; 
const drawerWidth = 240;

function MainLayout() {
    return (
        <Box sx={{ display: "flex" }}>
            <Navbar />
            <Sidebar />
            <Box component="main"
                sx={{
                    flexGrow: 1,
                    // p: 3,
                    width: `calc(100% - ${drawerWidth}px)`,

                }}
            >
                   <Toolbar />
                <Outlet />
            </Box>
        </Box>
    );
}

export default MainLayout;