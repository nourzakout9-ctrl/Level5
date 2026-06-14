import { Outlet } from "react-router";
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';
import Link from '@mui/material/Link';

export default function Root() {
  return (
    <div>
<AppBar position="static">
        <Toolbar>
          {/* <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Expenses
          </Typography> */}
          <Link href="/" sx={{ flexGrow: 1 }} color="inherit"
          underline="none">Expenses</Link>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      <Outlet />

    </div>
  )
}