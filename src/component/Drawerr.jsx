import {
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import AddBoxIcon from "@mui/icons-material/AddBox";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import TuneIcon from "@mui/icons-material/Tune";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation, useNavigate } from "react-router";
import { Brightness4, Brightness7 } from "@mui/icons-material";
export default function Drawerr({ drawerWidth, setMyMode,hideDrawer, Display, typeDrawer }) {
  let locate = useLocation();
  console.log(locate.pathname);
  let navigate = useNavigate();
  const theme = useTheme();
  return (
    <Drawer
      sx={{
        display: {xs: Display , sm:"block"},
        
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant={typeDrawer}
      anchor="left"
      open={true}
      onClose={() => {
        hideDrawer()
      }
      }
    >
      <List>
        <ListItem
          disablePadding
          sx={{ display: "flex", justifyContent: "center", mb: "15px" }}
        >
          <IconButton
            onClick={() => {
              localStorage.setItem(
                "currentMode",
                theme.palette.mode === "dark" ? "light" : "dark",
              );
              setMyMode(theme.palette.mode === "light" ? "dark" : "light");
            }}
            color="inherit"
          >
            {theme.palette.mode === "dark" ? (
              <Brightness7 sx={{ color: "yellow" }} />
            ) : (
              <Brightness4 />
            )}
          </IconButton>
        </ListItem>

        <Divider />

        <ListItem
          disablePadding
          sx={{
            // @ts-ignore
            bgcolor: locate.pathname === "/" ? theme.palette.malak.main : null,
          }}
        >
          <ListItemButton
            onClick={() => {
              navigate("/");
            }}
          >
            <ListItemIcon>
              <MonetizationOnIcon />
            </ListItemIcon>
            <ListItemText primary="Expenese" />
          </ListItemButton>
        </ListItem>

        <ListItem
          disablePadding
          sx={{
            bgcolor:
              // @ts-ignore
              locate.pathname === "/add" ? theme.palette.malak.main : null,
          }}
        >
          <ListItemButton
            onClick={() => {
              navigate("add");
            }}
          >
            <ListItemIcon>
              <AddBoxIcon />
            </ListItemIcon>
            <ListItemText primary="Add" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <AccountBoxIcon />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <TuneIcon />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}