import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "../components/layout/Navbar/Navbar";
import Sidebar from "../components/layout/Sidebar/Sidebar"; // ✅
function MainLayout() {
    return (
        <>
            <Navbar />
            <Sidebar />
            <Box component="main">
                <Outlet />
            </Box>
        </>
    );
}

export default MainLayout;