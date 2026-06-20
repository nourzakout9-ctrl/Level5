import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { teal } from "@mui/material/colors";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { useState } from "react";
import { Outlet } from "react-router";
const drawerWidth = 240;
export default function Root() {
  const [mode, setmode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
        ? "light"
        : "dark",
  );
  const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#647488",
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: teal[500],
            },
          }),
    },
  });
  const [Display, setDisplay] = useState("none");
  const [typeDrawer, setTypeDrawer] = useState("permanent");
  const showDrawer = () => {
    setTypeDrawer("temporary")
          setDisplay("block")
  }

  const hideDrawer = () => {
    setTypeDrawer("permanent")
        setDisplay("none")

  }
  
  
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        <Appbar
          drawerWidth={drawerWidth}
         showDrawer={showDrawer}        />
        <Drawerr
          drawerWidth={drawerWidth}
          setMyMode={setmode}
          Display={Display}
          typeDrawer={typeDrawer}
         hideDrawer={hideDrawer}        />
        <Box
          component="main"
          sx={{
            ml: { sm: `${drawerWidth}px` },
            display: "flex",
            justifyContent: "center",
            mt: "60px",
          }}
        >
          <Outlet />
        </Box>
      </div>
    </ThemeProvider>
  );
}