import { Link, Links, useNavigate } from "react-router-dom";
import style from "./Navbar.module.css"

import {
  Navbar as NavbarUI,
  NavbarBrand,
  NavbarContent,
  NavbarItem,

  Input,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const SearchIcon = ({ size = 24, strokeWidth = 1.5, width, height, ...props }) => {

  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={height || size}
      role="presentation"
      viewBox="0 0 24 24"
      width={width || size}
      {...props}
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
      <path
        d="M22 22L20 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};


export default function Navbar() {

  async function getUserInfo() {
    return await axios.get("https://linked-posts.routemisr.com/users/profile-data", {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }


  let { data, isLoading, isError, error } = useQuery({
    queryKey: ["getUserInfo"],
    queryFn: getUserInfo,
    select: function (data) {
      return data.data.user
    }

  })





  let { UserLogin, SetUserLogin } = useContext(UserContext)

  let navigate = useNavigate()

  function signout() {
    localStorage.removeItem("userToken")
    SetUserLogin(null)
    navigate("/login")
  }

  return (
    <>
      <NavbarUI isBordered>
        <NavbarContent justify="start">
          <NavbarBrand className="mr-4">

            <p className="hidden sm:block font-bold text-inherit"><Link to={"/"}>Social App</Link></p>
          </NavbarBrand>
          <NavbarContent className="hidden sm:flex gap-3">
            {/* content */}
          </NavbarContent>
        </NavbarContent>

        <NavbarContent as="div" className="items-center" justify="end">
          {UserLogin != null ? <><Input
            classNames={{
              base: "max-w-full w-[400px] h-10",
              mainWrapper: "h-full",
              input: "text-small",
              inputWrapper:
                "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
            }}
            placeholder="Search Posts..."
            size="sm"
            startContent={<SearchIcon size={18} />}
            type="search"
          />
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="secondary"
                  name="Jason Hughes"
                  size="sm"
                  src={data?.photo}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as <span className="text-blue-600">{data?.name}</span></p>
                  <p className="font-semibold">Email : <span className="text-blue-400">{data?.email}</span></p>
                </DropdownItem>
                <DropdownItem key="settings">My Settings</DropdownItem>
                <DropdownItem key="profile"><Link to={"/profile"}>My Profile</Link></DropdownItem>



                <DropdownItem key="help_and_feedback">Help & Feedback</DropdownItem>
                <DropdownItem key="logout" color="danger" onClick={signout}>
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown></> : <><NavbarItem as={Link} to="/login">Login</NavbarItem>
            <NavbarItem as={Link} to="/register">Register</NavbarItem></>}



        </NavbarContent>
      </NavbarUI>
    </>
  )
}
