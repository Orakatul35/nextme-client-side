import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import AddPage from "../Pages/AddPage";
import LoginPage from "../Pages/LoginPage";
import ListingDetailsPage from "../Pages/ListingDetailsPage";
import RoommateList from "../Component/RoommateList";
import RoommateEditForm from "../Component/RoommateEditForm";
import RoomMateEditPage from "../Pages/RoomMateEditPage";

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
      {
        path: "/details",
        element:<ListingDetailsPage></ListingDetailsPage>
      },
      {
        path: "/roommate-list",
        element : <RoommateList></RoommateList>
      },
      {
        path : "/edit-roommate/:id",
        element : <RoomMateEditPage></RoomMateEditPage>
      }
     
    ],
  },
]);

export default router;
