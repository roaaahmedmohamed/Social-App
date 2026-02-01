import axios from "axios";
import { createContext } from "react";


export let PostsContext = createContext()

export function PostsContextProvider({children}){


    function getPosts(){
       return axios.get("https://linked-posts.routemisr.com/posts?limit=50",{
            headers:{
                token:localStorage.getItem("userToken")

            }
        }).then((res)=>{
            return res.data.posts;
            
        }).catch((err)=>{
            return err.response.data.error;
            
        })
    }


    return <PostsContext.Provider value={{getPosts}}>
        {children}
    </PostsContext.Provider>
}