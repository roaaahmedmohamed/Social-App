import axios from "axios"
import style from "./Profile.module.css"
import { useQuery } from "@tanstack/react-query"
import { Tabs, Tab, Card, CardBody } from "@heroui/react";
import { useState } from "react";
import UserPosts from './../UserPosts/UserPosts';
import Setting from './../Setting/Setting';
import CreatePost from './../CreatePost/CreatePost';

export default function Profile() {




 


  async function getUserInfo() {
    return await axios.get("https://linked-posts.routemisr.com/users/profile-data", {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }


  let { data, isLoading, isError, error ,refetch } = useQuery({
    queryKey: ["getUserInfo"],
    queryFn: getUserInfo,
    select: function (data) {
      return data.data.user
    }

  })

 

    let tabs = [
    {
      id: "myPosts",
      label: "My Posts",
      content:<UserPosts userId={data?._id}></UserPosts>
    },
    {
      id: "setting",
      label: "Setting",
      content:<Setting refetchUser={refetch}></Setting>
        
    },

  ];

   const [activeTab, setActiveTab] = useState(tabs[0]);

  console.log(data);



  return (

    
    <>
    
   {/* <div className="hidden">
     <CreatePost userImg={data?.photo}></CreatePost>
   </div> */}

    <div className="bg-slate-100  overflow-auto">

      <CreatePost userImg={data?.photo}></CreatePost>

      <div className="bg-white p-7 mx-auto w-full md:w-[60%] lg:w-[50%] mt-7 border border-slate-200">

        <div className="flex items-center gap-2.5 ">
          <img src={data?.photo} className="rounded-full w-15" alt="user photo" />


          <div className="flex items-center justify-between w-full">
            <div>
              <h2 className="text-xl font-semibold ">{data?.name} <span className="text-xs text-slate-400">/ {data?.email}</span></h2>
              <span className="text-xs text-slate-400 mt-7">{data?.gender}</span>
            </div>

            <div className="flex items-center gap-5">
              <div className="text-center">
                <p className="font-bold">207</p>
                <span className="text-xs text-slate-500">Followers</span>

              </div>

              <div className="text-center">
                <p className="font-bold">135</p>
                <span className="text-xs text-slate-500">Following</span>

              </div>
            </div>


          </div>


        </div>

        <hr className="border-slate-600 opacity-10 mt-5" />

        <div className="flex mt-7 flex-col">
          <Tabs
            aria-label="Dynamic tabs"
            selectedKey={activeTab.id}
            onSelectionChange={(key) => {
              const selected = tabs.find(tab => tab.id === key);
              setActiveTab(selected);
            }}
          >
            {tabs.map((item) => (
              <Tab key={item.id} title={item.label} />
            ))}
          </Tabs>
        </div>



      </div>

      <div className="bg-white p-7 mx-auto w-full md:w-[60%] lg:w-[50%] my-7 border border-slate-200">
        {activeTab.content}
      </div>


    </div>
    </>
  )
}
