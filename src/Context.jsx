import { createContext } from "react";

const UrlContext = createContext();

const UrlProvider = ({children}) => {

  return <UrlContext.Provider>
    {children}
  </UrlContext.Provider>
};

export default UrlProvider;