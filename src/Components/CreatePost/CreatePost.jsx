import { Button, Input } from "@heroui/react";
import style from "./CreatePost.module.css"

import { useState } from "react";
import axios from 'axios';
import toast from "react-hot-toast";

export default function CreatePost({ userImg, refetchPosts }) {

  // console.log(props.userImg);

  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handlePost() {
    if (!body && !image) {
      return
    }

    let form = new FormData()
    form.append("body", body)

    form.append("image", image)
    
    try {
      setLoading(true)
      await axios.post("https://linked-posts.routemisr.com/posts",form,{
        headers:{
          token:localStorage.getItem("userToken")
        }
      })
      setBody("")
      setImage(null)
       if (refetchPosts) refetchPosts();
        toast.success("Post created successfully! ");
    } catch (error) {
       console.error(error);
      toast.error("Failed to create post ");
    }finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 mx-auto bg-white  w-full md:w-[60%] lg:w-[50%] mt-7 rounded-xl border border-slate-200">

      <div>
        <img src={userImg} className="rounded-full w-8.75" alt="" />
        <Input placeholder="What's on your mind ?" type="text" variant={"underlined"} value={body} onChange={(e) => {
          return setBody(e.target.value)
        }} />


      </div>

      <div className="flex items-center gap-3 mt-5">
        <i className="fa-regular fa-image"></i>  <Input label="Choose new Photo" type="file" size="sm" onChange={(e) => {
          return setImage(e.target.files[0])
        }} />
        <Button color="primary" className="" radius="full" onPress={handlePost} isLoading={loading}>Post</Button>
      </div>

    </div>
  )
}
