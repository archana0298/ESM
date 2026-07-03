import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";
import SettingsIcon from "@mui/icons-material/Settings";

import ROUTES from "./routes";

const navigation = [
  {
    id: "1",
    title: "Dashboard",
    icon: DashboardIcon,
    path: ROUTES.DASHBOARD,
  },
  {
    id: "2",    
    title: "Employees",
    icon: PeopleIcon,
    path: ROUTES.EMPLOYEES,
  },
  {
    id: "3",
    title: "Departments",
    icon: BusinessIcon,
    path: ROUTES.DEPARTMENTS,
  },
  { 
    id: "4",
    title: "Attendance",
    icon: EventAvailableIcon,
    path: ROUTES.ATTENDANCE,
  },
  {
    id: "5",
    title: "Leave",
    icon: BeachAccessIcon,
    path: ROUTES.LEAVE,
  },
  { 
    id: "6",
    title: "Settings",
    icon: SettingsIcon,
    path: ROUTES.SETTINGS,
  },
];

export default navigation;