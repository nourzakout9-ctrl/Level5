import { Outlet } from "react-router";
import Typography from '@mui/material/Typography';

export default function Root() {
  return (
    <div>
 <Typography variant="h5" component="h3"  color="secondary">
MUI
      </Typography>

      <Outlet />

    </div>
  )
}