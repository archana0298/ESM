import { AppBar, Avatar, Badge, Box, IconButton, Toolbar, Typography } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useState } from "react";
import UserMenu from "../UserMenu/UserMenu";
function Navbar() {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    }
    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
            }}
            elevation={1}
            color="inherit"
        >
            <Toolbar>
                <Typography
                    variant="h6"
                    fontWeight={700}
                >
                    EMS Pro
                </Typography>
                <Box sx={{ flexGrow: 1 }} />
                <Typography variant="h6">
                    Employee Management System
                </Typography>
                <IconButton>
                    <Badge
                        badgeContent={4}
                        color="error"
                    >
                        <NotificationsIcon />
                    </Badge>

                </IconButton>
                <IconButton
                    onClick={handleOpen}
                >
                    <Avatar
                        sx={{
                            bgcolor: "secondary.main",
                        }}
                    >
                        A
                        <UserMenu anchorEl={anchorEl} setAnchorEl={setAnchorEl} />
                    </Avatar>
                </IconButton>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;