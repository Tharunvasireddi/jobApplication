"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/lib/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/lib/ui/card";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "@/lib/auth/auth-client";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    try {
      const result = await signIn.email({
        email,
        password,
      });
      console.log("this is response at signin page :", result);
      if (result.error) {
        setError(result.error.message ?? "unexpated error occured");
        throw new Error(result.error.message ?? "unexpated error occured");
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      console.log("error while loginin :", error);
      setError("something unexpeced happening");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className=" flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-white p-4">
      <Card className="w-full max-w-md border-gray-200 shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="font-bold text-2xl text-black">
            Sign In
          </CardTitle>
          <CardDescription className="text-gray-600">
            Login with your credentials
          </CardDescription>
        </CardHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="enter your email"
                className="focus :border-primary focus:ring-primary border-gray-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">
                password
              </Label>
              <Input
                id="password"
                type="password"
                required
                placeholder="enter your password"
                className="focus :border-primary focus:ring-primary border-gray-300"
                minLength={8}
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-center justify-center space-y-4">
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
            <p className="text-center text-sm text-gray-600">
              Dont have accoount?{" "}
              <Link href={"/signup"} className="text-primary">
                Sign Up
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
