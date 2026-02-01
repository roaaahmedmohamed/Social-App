import style from "./Login.module.css"
import { Input } from '@heroui/react';
import { Button } from '@heroui/react';
import { useForm } from "react-hook-form";
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";

export default function Login() {


  let { UserLogin, SetUserLogin } = useContext(UserContext)

  let [userError, SetUserError] = useState("")
  let [isLoading, SetIsLoading] = useState(false)

  let navigate = useNavigate()

  let schema = z.object({
    email: z.string().email('Email must be a valid format'),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password must contain at least 8 characters, including uppercase, lowercase, number and special character"),

  })

  let form = useForm({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: zodResolver(schema)
  })

  function handleLogin(values) {
    SetIsLoading(true)
    axios.post("https://linked-posts.routemisr.com/users/signin", values).then((res) => {

      if (res.data?.message == "success") {

        localStorage.setItem("userToken", res.data?.token)
        SetUserLogin(res.data?.token)
        SetIsLoading(false)
        navigate("/")
      }

    }).catch((err) => {
      SetUserError(err.response.data?.error)
      SetIsLoading(false)

    })


  }


  let { register, formState, handleSubmit } = form
  return (
    <>
      <div className="bg-slate-200 h-screen flex flex-col justify-center items-center ">
        <h1 className="text-2xl text-center pt-4"><i className="fa-solid fa-user me-2"></i>Login Form</h1>

        <div className=" container w-[80%] mx-auto ">
          <div className="row">

            <div className="w-full lg:w-1/2 mx-auto ">
              {userError && <h2 className="text-red-400 text-xl text-center">{userError}</h2>}
              <form onSubmit={handleSubmit(handleLogin)}>

                <Input {...register("email")} label="Email" placeholder="Enter your Email" type="Email" variant={"faded"} className="my-7" />
                {formState.errors.email && formState.touchedFields.email ? <p className="text-center text-red-400">{formState.errors.email.message}</p> : ""}
                <Input {...register("password")} label="Password" placeholder="Enter your Password" type="Password" variant={"faded"} className="my-7" />
                {formState.errors.password && formState.touchedFields.password ? <p className="text-center text-red-400">{formState.errors.password.message}</p> : ""}

                <div className="flex justify-center items-center">
                  <p>Don't have an account <span className="underline font-bold"><Link to="/register" >Sign Up?</Link></span></p>
                  <Button isLoading={isLoading} color="primary" variant="ghost" className="ms-auto block mt-4 " type="submit">
                    Login
                  </Button>
                </div>
              </form>
            </div>



          </div>
        </div>

      </div>

    </>
  )
}
