import { Outlet } from "react-router";

export default function Root() {
  return (
    <div>
      <p>hi root</p>
      <Outlet />

    </div>
  )
}