import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { pink } from "@mui/material/colors";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { useState } from "react";
import { Outlet } from "react-router";
const drawerWidth = 240;
export default function Root() {
    const [myMode, setMyMode] = useState(
      localStorage.getItem("currentMode") === null ? "dark" :
      localStorage.getItem("currentMode") === "light" ? "light" : "dark"
    );
  const darkTheme = createTheme({
  palette: {
    // @ts-ignore
    mode: myMode,
    // @ts-ignore
    myColor:{
      main :"#c62828",
      ContrastText: "#fff",
    },
    primary: {main: pink[500],
      light: pink[200]

    }
  },
});
  return (
     <ThemeProvider theme={darkTheme}>
        <CssBaseline />
    <div>
      <Appbar drawerWidth={drawerWidth} />
      <Drawerr drawerWidth={drawerWidth} setMyMode={setMyMode} />
    <Box component="main"
    sx={{ml: `${drawerWidth}px`, display:"flex", justifyContent:"center", mt:"60px"}}>
        <Outlet />
    </Box>
    </div>
    </ThemeProvider>
  );
}