import { Divider, Menu, MenuItem } from "@mui/material";
function UserMenu({ anchorEl,setAnchorEl }) {

    const handleClose = () => {
        setAnchorEl(null);
    }

    return (
        <>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
            >
                <MenuItem>
                    Profile
                </MenuItem>
                <MenuItem>
                    Settings
                </MenuItem>
                <Divider />
                <MenuItem>
                    Logout
                </MenuItem>
            </Menu>
        </>
    )
}
export default UserMenu;