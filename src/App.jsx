import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from "./Components/Home/Home"
import Layout from "./Components/Layout/Layout"
import Login from "./Components/Login/Login"
import Register from "./Components/Register/Register"
import Profile from "./Components/Profile/Profile"
import NotFound from "./Components/NotFound/NotFound"
import { HeroUIProvider } from "@heroui/react";
import { UserContextProvider } from './context/UserContext'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import { PostsContextProvider } from './context/PostsContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PostDetails from './Components/PostDetails/PostDetails'
import { Toaster } from "react-hot-toast";


function App() {

  let query = new QueryClient()

  let routes = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { index: true, element: <ProtectedRoute><Home /></ProtectedRoute> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
        { path: "postDetails/:id", element: <ProtectedRoute><PostDetails /></ProtectedRoute> },
        { path: "*", element: <NotFound /> },


      ]
    }])

  return (
    <>
      <UserContextProvider>

        <PostsContextProvider>
          <HeroUIProvider>

            <QueryClientProvider client={query}>
              <RouterProvider router={routes}></RouterProvider>
               <Toaster position="top-right" />
            </QueryClientProvider>

          </HeroUIProvider>
        </PostsContextProvider>


      </UserContextProvider>

    </>
  )
}

export default App
