import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "../lib/ui/button";

export default function Navbar() {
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
        </div>
      </div>
    </nav>
  );
}
