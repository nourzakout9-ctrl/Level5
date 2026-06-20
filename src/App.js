import NotFound from "NotFound";
import Add from "./pages/Add";
import Expenses from "./pages/Expenses";
import Root from "./pages/Root";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Expenses/>}/>
      <Route path="add" element={<Add/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
  )
);

function App() {

  return (
      
            
  <RouterProvider router={router}/>

  )
}

export default App;