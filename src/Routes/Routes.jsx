import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import AddPage from "../Pages/AddPage";
import LoginPage from "../Pages/LoginPage";
import ListingDetailsPage from "../Pages/ListingDetailsPage";
import RoommateList from "../Component/RoommateList";
import RoommateEditForm from "../Component/RoommateEditForm";
import RoomMateEditPage from "../Pages/RoomMateEditPage";
import AllPostPage from "../Pages/AllPostPage";
import AboutPage from "../Pages/AboutPage";
import ContactPage from "../Pages/ContactPage";
import ErrorPage from "../Pages/ErrorPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    errorElement:<ErrorPage></ErrorPage>,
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
      },
      {
        path : "/allPost",
        element : <AllPostPage></AllPostPage>
      },
      {
        path : "/about",
        element : <AboutPage></AboutPage>
      },
      {
         path : "/contact",
         element : <ContactPage></ContactPage>
      },
     
    ],
  },
]);

export default router;
