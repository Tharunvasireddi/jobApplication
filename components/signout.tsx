"use client";
import { useRouter } from "next/navigation";
import { DropdownMenuItem } from "./ui/dropdown-menu";
import { signOut } from "@/lib/auth/auth-client";
export default function SingOut() {
  const router = useRouter();
  return (
    <DropdownMenuItem
      onClick={async () => {
        const result = await signOut();
        if (result.data) {
          router.push("/signin");
        } else {
          alert("Error while loging out");
        }
      }}
    >
      Log Out
    </DropdownMenuItem>
  );
}
