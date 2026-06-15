import { ThemeProvider, createTheme } from '@mui/material/styles';
import Add from "./pages/Add";
import Expenses from "./pages/Expenses";
import Root from "./pages/Root";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import CssBaseline from '@mui/material/CssBaseline';
import { pink } from '@mui/material/colors';
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Expenses/>}/>
      <Route path="add" element={<Add/>}/>
    </Route>
  )
);
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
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
function App() {
  return (
       <ThemeProvider theme={darkTheme}>
              <CssBaseline />
  <RouterProvider router={router}/>
  </ThemeProvider>
  )
}

export default App;