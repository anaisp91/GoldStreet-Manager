import { createBrowserRouter } from "react-router-dom";
import {
  ArtistDashboard,
  ArtistRegister,
  ArtistSetView,
  CreateMediaSet,
  Home,
  Login,
  ManagerArtistView,
  ManagerSetView,
  Mdashboard,
  Register,
  UpdateMediaArtist,
} from "../pages";
import {
  PublicLayout,
  PrivateLayout,
  ManagerLayout,
  ArtistLayout,
} from "../layouts";
import { UpdateManager } from "../pages/UpdateManager";
import { UpdateArtist } from "../pages/UpdateArtist";
import { HomeRedirect } from "../components/HomeRedirect";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/app",
        element: <HomeRedirect />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
  {
    element: <PrivateLayout />,
    children: [
      {
        element: <ManagerLayout />,
        children: [
          {
            path: "/mdash",
            element: <Mdashboard />,
          },
          {
            path: "/add",
            element: <ArtistRegister />,
          },
          {
            path: "/artistView/:artistId",
            element: <ManagerArtistView />,
          },
          {
            path: "/mset/:id",
            element: <ManagerSetView />,
          },
          {
            path: "/update",
            element: <UpdateManager />,
          },
          {
            path: "/updateartist/:artistId",
            element: <UpdateArtist />,
          },
        ],
      },
      {
        element: <ArtistLayout />,
        children: [
          {
            path: "/adash",
            element: <ArtistDashboard />,
          },
          {
            path: "/aset/:id",
            element: <ArtistSetView />,
          },
          {
            path: "/create",
            element: <CreateMediaSet />,
          },
          {
            path: "/aupdate/:id",
            element: <UpdateMediaArtist />,
          },
        ],
      },
    ],
  },
]);
