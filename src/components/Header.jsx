import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button"
import { BarLoader } from "react-spinners";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LinkIcon, LogOut } from "lucide-react";
import { UrlState } from "../Context";
import { logout } from "../database/apiAuth";
import useFetch from "../hooks/useFetch";

const Header = () => {
    const navigate =  useNavigate();
    const {user, fetchUser} = UrlState();

    const {loading, fn: fnLogout} = useFetch(logout);

    async function handleLogOut(){
      await fnLogout();
      fetchUser();
      console.log(user);
      
      navigate("/");
    }

  return (
    <nav className="px-[3%] flex justify-between items-center py-[1.8%]">
      <Link to="/">
        <img src="/logo.png" alt="logo" className="h-16"/>
      </Link>

      <div>
         {!user ? 
            <Button onClick={() => navigate("/auth")}>Login</Button>
            :(
                <DropdownMenu>
                    <DropdownMenuTrigger className="rounded-full overflow-hidden cursor-pointer mr-[2.5vw]">
                        <Avatar className="w-[4.5vw] h-[4.5vw]">
                            <AvatarImage src={user?.user_metadata?.profile_pic} className="w-full h-full object-cover object-center" />
                            {/* <AvatarFallback>{user?.user_metadata?.name?.split(" ")[0][0] + user?.user_metadata?.name.split(" ")[1][0].toUpperCase()}</AvatarFallback> */}
                        </Avatar>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent >
                        <DropdownMenuLabel>{user?.user_metadata?.name}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <Link to="/dashboard">
                          <DropdownMenuItem className="cursor-pointer">
                            <LinkIcon/>My Links
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem className="text-red-400">
                          <LogOut className="text-red-400"/>
                          <span onClick={handleLogOut}>Logout</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
      </div>

      {loading && <BarLoader className="mb-4" width={"100%"} color="#36d7b7"/>}
    </nav>
  );
};

export default Header;