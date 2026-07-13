import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from "@mui/material";
import navigation from "../../../constants/navigation";
import { useLocation, useNavigate } from "react-router-dom";
const drawerWidth = 240;

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    return (
        <Drawer
            variant="permanent"

            sx={{
                width: drawerWidth,
                flexShrink: 0,

                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box'
                }
            }}
        >
            <Toolbar />
            <Typography
                variant="h5"
                fontWeight={700}
                color="primary"
            >
                EMS Pro
            </Typography>
            <List>

                {navigation.map((item) => {
                    const Icon = item.icon;
                    return (<ListItem key={item.id} disablePadding>
                        <ListItemButton
                            selected={location.pathname === item.path}
                            onClick={() => navigate(item.path)}
                            sx={{
                                mx: 1,
                                borderRadius: 2,

                                "&.Mui-selected": {
                                    bgcolor: "primary.main",
                                    color: "white",
                                },

                                "&.Mui-selected .MuiListItemIcon-root": {
                                    color: "white",
                                },

                                "&:hover": {
                                    bgcolor: "primary.light",
                                },
                            }}
                        >
                            <ListItemIcon>
                                <Icon />
                            </ListItemIcon>
                            <ListItemText primary={item.title} />
                        </ListItemButton>
                    </ListItem>
                    )
                }
                )}
            </List>
        </Drawer>
    )
}
export default Sidebar;