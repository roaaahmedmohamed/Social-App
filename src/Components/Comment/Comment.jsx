import style from "./Comment.module.css"
import img from "../../assets/download.png"
import { Tooltip } from "@heroui/react";
export default function Comment({ comment }) {

  // console.log(comment);

  return (
    <>

      <div className=" p-3 mt-7 bg-slate-100 rounded-xl">

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2">
            <img src={comment?.commentCreator?.photo} onError={(e) => { e.currentTarget.src = img; }} className="w-9 h-9 rounded-full" alt="user" />
            <h4 className="ms-2">{comment?.commentCreator?.name}</h4>
          </div>

          <div>
            <span className=" text-xs text-slate-400 p-2">{comment?.createdAt}</span>
          </div>

        </div>

        <div className="my-7 px-3 flex items-center justify-between">
          <p>{comment?.content}</p>

            <div className="flex gap-3">
              <Tooltip content="Like Comment" showArrow={true}>
              <i className="fa-regular fa-heart "></i>
            </Tooltip>
             <Tooltip content="Reply Comment" showArrow={true}>
              <i className="fa-solid fa-reply"></i>
            </Tooltip>
            </div>
          
        </div>


      </div>

    </>
  )
}
