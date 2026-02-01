import style from "./Home.module.css"
import img from "../../assets/1.jpg"
import { Button, Input } from "@heroui/react"
import { useContext, useEffect, useState } from "react"
import { PostsContext } from "../../context/PostsContext"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Comment from './../Comment/Comment';
import { Link } from "react-router-dom"
import CreatePost from './../CreatePost/CreatePost';
export default function Home() {

  // let { getPosts } = useContext(PostsContext)
  // let [Posts, SetPosts] = useState([])

  // async function getAllPosts() {
  //   let res = await getPosts()
  //   console.log(res);
  //   SetPosts(res)

  // }

  // useEffect(() => {
  //   getAllPosts()
  // }, [])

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

  async function getAllPosts() {
    return await axios.get("https://linked-posts.routemisr.com/posts?limit=50", {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }

  let { data, isError, error, isLoading,refetch } = useQuery({
    queryKey: ["getAllPosts"],
    queryFn: getAllPosts,
    select: function (data) {
      return data?.data?.posts
    }
  })

  console.log(data);


  if (isLoading) {
    return (<div className="spinner flex justify-center items-center h-screen">
      <div className="bounce1"></div>
      <div className="bounce2"></div>
      <div className="bounce3"></div>
    </div>)
  }

  if (isError) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-red-800">
        <i className="fa-solid fa-triangle-exclamation text-5xl mb-4"></i>
        <h2 className="text-2xl font-semibold text-center">
          {error.message}
        </h2>
      </div>
    );
  }

  return <>

    <div className="bg-slate-100 overflow-auto">
<CreatePost refetchPosts={refetch}></CreatePost>
      
      {data.map((post) => {
        return <>

          {post.body && <div className="p-4 mx-auto bg-white  w-full md:w-[60%] lg:w-[50%] mt-7  ">
            <div className="flex  justify-between">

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

            <div className="mt-9 flex gap-2.5  items-center">
              <img src={img} className="rounded-full size-7.5 " alt="" />
              <Input label="Share your thoughts here..." type="text" size={"sm"} value={CommentText} onChange={(e) => {
                return SetCommentText(e.target.value)
              }} />
              <Button color="primary" onPress={() => createComment(post?._id)}>Add</Button>
            </div>

            <Comment comment={post?.comments[0]}></Comment>

          </div>}

        </>
      })}
    </div>

  </>
}
