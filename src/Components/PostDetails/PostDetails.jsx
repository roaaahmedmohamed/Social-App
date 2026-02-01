import { useParams } from "react-router-dom"
import style from "./PostDetails.module.css"
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import img from "../../assets/1.jpg"
import { Button, Input } from "@heroui/react";
import Comment from './../Comment/Comment';
import { useState } from "react";

export default function PostDetails() {


  let [CommentText, SetCommentText] = useState('')


  async function createComment(postId) {
    if (!CommentText) {
      return
    }

    await axios.post("https://linked-posts.routemisr.com/comments", {
      content: CommentText,
      post: postId
    }, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })

    SetCommentText("")
  }



  let { id } = useParams()
  console.log(id);

  async function getSinglePost() {

    return axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })

  }

  let { data, isLoading, isError, error } = useQuery({
    queryKey: ["getSinglePost"],
    queryFn: getSinglePost,
    select: function (data) {
      return data?.data?.post
    }
  })
  console.log(data);







  return (
    <>

      <div className="bg-slate-100 overflow-auto">
        <div className="p-7 mx-auto bg-white  w-full md:w-[60%] lg:w-[50%] mt-7 border border-slate-100 ">
          <div className="flex  justify-between">

            <div className="flex items-center gap-2" >
              <img src={data?.user.photo} className="rounded-full size-7.5 " alt="" />
              <h2 className="font-semibold">{data?.user.name}</h2>
            </div>

            <div className=" p-2 text-center">
              <i className="fa-solid fa-ellipsis cursor-pointer"></i>
              <p className="text-slate-600 text-xs">{data?.createdAt}</p>
            </div>
          </div>
          <hr className="border-slate-600 opacity-10 mt-3" />
          <div className="mt-7">
            {data?.body && <p className="mb-4">{data?.body}</p>}
            <img src={data?.image} className="w-full" alt="" />
          </div>

          <div className="flex gap-14">
            <div className="flex gap-1 items-center mt-10 cursor-pointer">
              <i className="fa-regular fa-heart "></i>
              <p>Likes</p>
            </div>

            <div className="flex gap-1 items-center mt-10 cursor-pointer">
              <i className="fa-regular fa-comment "></i>
              <p>Comments</p>
            </div>

            <div className="flex gap-1 items-center mt-10 cursor-pointer">
              <i className="fa-solid fa-share "></i>
              <p>Share</p>
            </div>

          </div>

          <div className="mt-9 flex gap-2.5  items-center">
            <img src={img} className="rounded-full size-7.5 " alt="" />
            <Input label="Share your thoughts here..." type="text" size={"sm"} value={CommentText} onChange={(e) => {
                return SetCommentText(e.target.value)
              }}/>
            <Button color="primary" onPress={() => createComment(data?._id)}>Add</Button>

          </div>

          {data?.comments.map((ele) => {
            return <Comment comment={ele}></Comment>
          })}

        </div>
      </div>

    </>
  )
}
