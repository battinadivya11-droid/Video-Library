import React from "react";
import { createBrowserRouter } from "react-router-dom";

import VideoTutorialHome from "../video-tutorial-home.jsx";

import AdminLogin from "../components/admin/admin-login.jsx";
import AdminDashboard from "../components/admin/admin-dashboard.jsx";

import UserLogin from "../components/user/user-login.jsx";
import UserRegister from "../components/user/user-register.jsx";
import UserDashboard from "../components/user/user-dashboard.jsx";

const router = createBrowserRouter([
  { path: "/", element: <VideoTutorialHome /> },

  { path: "/admin/login", element: <AdminLogin /> },
  { path: "/admin/dashboard", element: <AdminDashboard /> },

  { path: "/user/login", element: <UserLogin /> },
  { path: "/user/register", element: <UserRegister /> },
  { path: "/user/dashboard", element: <UserDashboard /> },
]);

export default router;

