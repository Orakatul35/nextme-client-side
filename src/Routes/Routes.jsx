import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import AddPage from "../Pages/AddPage";
import LoginPage from "../Pages/LoginPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/addPage",
        element:<AddPage></AddPage>
      },
      {
        path: "/login",
        element: <LoginPage></LoginPage>
      },
     
    ],
  },
]);

export default router;
