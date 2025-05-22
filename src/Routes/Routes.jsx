import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/MainLayout";
import Home from "../Pages/Home";
const router = createBrowserRouter([
  {
    path: "/",
    element:<Layout></Layout>,
    children: [
      
    ]
  }
]);

export default router;
