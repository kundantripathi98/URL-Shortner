import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useSearchParams } from "react-router";
import Login from "../components/Login";
import Signup from "../components/Signup";
import { UrlState } from "../Context";
import { useEffect } from "react";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const longLink = searchParams.get("createNew");
  const navigate = useNavigate();

  // const {isAuthenticated, loading} = UrlState();

  // useEffect(()=>{
  //   // if(isAuthenticated && !loading){
  //   //   navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`);
  //   // }
  //   // console.log(isAuthenticated, loading);
    
  // }, [, loading]);

  return (
    <div className="flex flex-col items-center gap-10">
      <h1 className="text-5xl font-extrabold">
        { longLink
          ? "Hold up! Let's login first.." 
          : "Login / Signup"
        }
      </h1>

      <Tabs defaultValue="login" className="w-[400px] flex flex-col items-center">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Signup</TabsTrigger>
        </TabsList>
        <TabsContent value="login"><Login/></TabsContent>
        <TabsContent value="signup"><Signup/></TabsContent>
      </Tabs>
    </div>
  );
};

export default Auth;