import style from "./Register.module.css"
import { Input } from "@heroui/react";
import { Select, SelectItem, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import z from "zod"
import { zodResolver } from './../../../node_modules/@hookform/resolvers/zod/src/zod';
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
export default function Register() {



  let navigate = useNavigate()

  let [userError, SetUserError] = useState("")
  let [isLoading, SetIsLoading] = useState(false)

  const gender = [
    { key: "male", label: "Male" },
    { key: "female", label: "Female" },
  ];

  let schema = z.object({
    name: z.string().min(2, "Name should be atleaset 2 characters ").max(10, "Name should be atmaximem 10 characters"),
    email: z.string().email('Email must be a valid format'),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password must contain at least 8 characters, including uppercase, lowercase, number and special character"),
    rePassword: z.string(),
    dateOfBirth: z.string().refine((dateValue) => {
      let userDate = new Date(dateValue)
      let now = new Date()
      now.setHours(0, 0, 0)
      return userDate < now
    }, "Date can't be in the future"),
    gender: z.enum(["male", "female"], "Gender must be Male or Female")
  }).refine((obj) => {
    return obj.password === obj.rePassword
  }, {
    error: "Password and Repassword must be matched",
    path: ["rePassword"]
  })

  let form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: ""
    },
    resolver: zodResolver(schema)
  })

  let { register, handleSubmit, formState } = form


  function handleRegister(values) {

    SetIsLoading(true)
    axios.post("https://linked-posts.routemisr.com/users/signup", values).then((res) => {

      if (res.data?.message=="success") {
        navigate("/login")
        SetIsLoading(false)
      }
    }).catch((err) => {
      SetUserError(err.response.data?.error)
      SetIsLoading(false)

    })

  }

  return (
    <>

      <div className="bg-slate-200  ">
        <h1 className="text-2xl text-center pt-4"><i className="fa-solid fa-user me-2"></i>Register Form</h1>

        <div className=" container w-[80%] mx-auto ">
          <div className="row">

            <div className="w-full lg:w-1/2 mx-auto ">
              {userError&&<h2 className="text-red-400 text-xl text-center">{userError}</h2>}
              <form onSubmit={handleSubmit(handleRegister)}>
                <Input {...register("name")} label="Name" placeholder="Enter your Name" type="text" variant={"faded"} className="my-7" />
                {formState.errors.name && formState.touchedFields.name ? <p className="text-center text-red-400">{formState.errors.name.message}</p> : ""}
                <Input {...register("email")} label="Email" placeholder="Enter your Email" type="Email" variant={"faded"} className="my-7" />
                {formState.errors.email && formState.touchedFields.email ? <p className="text-center text-red-400">{formState.errors.email.message}</p> : ""}
                <Input {...register("password")} label="Password" placeholder="Enter your Password" type="Password" variant={"faded"} className="my-7" />
                {formState.errors.password && formState.touchedFields.password ? <p className="text-center text-red-400">{formState.errors.password.message}</p> : ""}
                <Input  {...register("rePassword")} label="Re-Password" placeholder="Enter your Re-Password" type="Password" variant={"faded"} className="my-7" />
                {formState.errors.rePassword && formState.touchedFields.rePassword ? <p className="text-center text-red-400">{formState.errors.rePassword.message}</p> : ""}
                <Input {...register("dateOfBirth")} label="Date Of Birth" placeholder="Enter your Birthday" type="Date" variant={"faded"} className="my-7" />
                {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth ? <p className="text-center text-red-400">{formState.errors.dateOfBirth.message}</p> : ""}
                <Select {...register("gender")} className="" label="Select Your Gender">
                  {gender.map((gender) => (
                    <SelectItem key={gender.key}>{gender.label}</SelectItem>
                  ))}
                </Select>
                {formState.errors.gender && formState.touchedFields.gender ? <p className="text-center text-red-400">{formState.errors.gender.message}</p> : ""}

                <div className="flex justify-center items-center">
                  <p>Already have an account <span className="underline font-bold"><Link to="/login" >Sign In?</Link></span></p>
                  <Button isLoading={isLoading} color="primary" variant="ghost" className="ms-auto block mt-4 " type="submit">
                  Continue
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
