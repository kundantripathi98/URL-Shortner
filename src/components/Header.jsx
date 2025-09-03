import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button"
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
import { useEffect } from "react";
import useFetch from "../hooks/useFetch";

const Header = () => {
    const navigate =  useNavigate();
    const {user, fetchUser} = UrlState();

    const {loading, fn: fnLogout} = useFetch(logout);

    async function handleLogOut(){
      await fnLogout();
      fetchUser();
      navigate("/");
      console.log("clicked");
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
                    <DropdownMenuTrigger className="rounded-full overflow-hidden cursor-pointer">
                        <Avatar className="w-[4.5vw] h-[4.5vw]">
                            <AvatarImage src={user?.user_metadata?.profile_pic} className="w-full h-full object-cover object-center" />
                            <AvatarFallback>{user?.user_metadata?.name.split(" ")[0][0] + user?.user_metadata?.name.split(" ")[1][0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent>
                        <DropdownMenuLabel>{user?.user_metadata?.name}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <LinkIcon/>
                            My Links
                            </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400">
                            <LogOut className="text-red-400"/>
                            <span onClick={handleLogOut}>Logout</span>
                            </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
      </div>
    </nav>
  );
};

export default Header;