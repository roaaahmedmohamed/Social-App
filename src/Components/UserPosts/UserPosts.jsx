import axios from "axios"
import style from "./UserPosts.module.css"
import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { Button, Input } from "@heroui/react"
import Comment from "../Comment/Comment"

export default function UserPosts({ userId }) {

  async function getUserPosts() {
    return await axios.get(`https://linked-posts.routemisr.com/users/${userId}/posts`, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }

  let { data, isLoading, isError, error } = useQuery({
    queryKey: ["getUserPosts"],
    queryFn: getUserPosts,
    select: function (data) {
      return data.data.posts
    }

  })

  console.log(data);


if (isLoading) {
  return (<div className="spinner flex justify-center items-center ">
      <div className="bounce1"></div>
      <div className="bounce2"></div>
      <div className="bounce3"></div>
    </div>)
  
}

  return (
    <>
      <div className="">
        {data?.map((post) => {
        return <>

          {post.body && <div className=" mx-auto w-full md:w-[60%]  p-4 border border-slate-300 mb-7 ">
            <div className="flex  justify-between   ">

              <div className="flex items-center gap-2" >
                <img src={post.user.photo} className="rounded-full size-7.5 " alt="" />
                <h2 className="font-semibold">{post.user.name}</h2>
              </div>

              <div className=" p-2 text-center">
                <i className="fa-solid fa-ellipsis cursor-pointer"></i>
                <p className="text-slate-600 text-xs">{post.createdAt}</p>
              </div>
            </div>
            <hr className="border-slate-600 opacity-10 mt-3" />
            <div className="mt-7">
              {post.body && <p className="mb-4">{post.body}</p>}
              <img src={post.image} className="w-full" alt="" />
            </div>

            <div className="flex gap-14">
              <div className="flex gap-1 items-center mt-10 cursor-pointer">
                <i className="fa-regular fa-heart "></i>
                <p>Likes</p>
              </div>

              <Link to={`/postDetails/${post._id}`}> <div className="flex gap-1 items-center mt-10 cursor-pointer">
                <i className="fa-regular fa-comment "></i>
                <p>Comments</p>
              </div></Link>

              <div className="flex gap-1 items-center mt-10 cursor-pointer">
                <i className="fa-solid fa-share "></i>
                <p>Share</p>
              </div>

            </div>

           
            {post?.comments.length > 0 && <Comment comment={post?.comments[0]}></Comment>}

          </div>}

        </>
      })}
      </div>

    </>
  )
}
