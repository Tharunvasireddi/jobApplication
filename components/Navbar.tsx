"use client";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "../lib/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import SingOut from "./signout";
import { useSession } from "@/lib/auth/auth-client";
export default function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="border-b border-gray-200 bg-white ">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between ">
        <Link
          href={"/"}
          className="flex items-center gap-2 text-xl font-semibold text-primary"
        >
          <Briefcase />
          Job Tracker
        </Link>
        <div className="flex items-center gap-4">
          {session?.user ? (
            <>
              <Link href={"/dashboard"}>
                <Button
                  variant={"ghost"}
                  className="text-gray-700 hover:text-black"
                >
                  DashBoard
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  
                    <Avatar>
                      <AvatarFallback className="bg-primary text-white">
                        {session.user.name[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {session.user.name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {session.user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <SingOut />
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href={"/signin"}>
                <Button
                  variant={"ghost"}
                  className="text-gray-700 hover:text-black text-center"
                >
                  Log In
                </Button>
              </Link>
              <Link href={"/signup"}>
                <Button
                  variant={"ghost"}
                  className="bg-primary hover:bg-primary/90 text-center text-gray-700"
                >
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
