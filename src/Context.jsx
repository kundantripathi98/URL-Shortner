import { createContext, useEffect } from "react";
import useFetch from "./hooks/useFetch";
import { getCurrentUser } from "./database/apiAuth";

const UrlContext = createContext();

const UrlProvider = ({children}) => {
  const {data: user, loading, fn: fetchUser} = useFetch(getCurrentUser);

  const isAuthenticated = user?.role === "Authenticated";

  useEffect(()=>{
    fetchUser();
  }, [])

  return <UrlContext.Provider value={{user, loading, fetchUser, isAuthenticated}}>
    {children}
  </UrlContext.Provider>
};

export default UrlProvider;