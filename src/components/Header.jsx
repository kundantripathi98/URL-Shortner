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
import { useState } from "react";
import { UrlState } from "../Context";

const Header = () => {
    const navigate =  useNavigate();
    const {isAuthenticated} = UrlState();

  return (
    <nav className="px-[3%] flex justify-between items-center py-[1.8%]">
      <Link to="/">
        <img src="/logo.png" alt="logo" className="h-16"/>
      </Link>

      <div>
         {!isAuthenticated ? 
            <Button onClick={() => navigate("/auth")}>Login</Button>
            :(
                <DropdownMenu>
                    <DropdownMenuTrigger className="rounded-full overflow-hidden cursor-pointer">
                        <Avatar className="w-[3.5vw] h-[3.5vw]">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>KT</AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent>
                        <DropdownMenuLabel>Kundan Tripathi</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <LinkIcon/>
                            My Links
                            </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400">
                            <LogOut className="text-red-400"/>
                            <span>Logout</span>
                            </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
      </div>
    </nav>
  );
};

export default Header;