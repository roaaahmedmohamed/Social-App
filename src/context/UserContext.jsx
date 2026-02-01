import { createContext, useState } from "react";


export let UserContext = createContext()

export function UserContextProvider({ children }) {


    let [UserLogin, SetUserLogin] = useState(localStorage.getItem("userToken"))

    return <UserContext.Provider value={{ UserLogin, SetUserLogin }}>
        {children}
    </UserContext.Provider>
}