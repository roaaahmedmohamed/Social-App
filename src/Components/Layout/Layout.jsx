import { Outlet } from "react-router-dom"
import style from "./Layout.module.css"
import Navbar from './../Navbar/Navbar';

export default function Layout() {
  return (
 <>
    <Navbar></Navbar>
    <Outlet></Outlet>
 </>

  )
}
