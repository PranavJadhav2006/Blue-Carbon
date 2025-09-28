"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useRouter } from "next/navigation";
import Link from "next/link"; // Import Link for navigation

export function LoginForm({ role }: { role: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login success
    console.log("Login submitted:", { email, password, role });
    // Redirect based on role
    if (role === "ngo" || role === "government") {
      router.push(`/${role}`);
    } else {
      // Default redirection if role is not specified or invalid
      router.push("/");
    }
  };

  return (
    <Card className="mx-auto max-w-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Login {role ? `as ${role.toUpperCase()}` : ""}</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <a href="#" className="ml-auto inline-block text-sm underline">
                Forgot your password?
              </a>
            </div>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Login
          </Button>
          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{" "}
          <div className="flex flex-col gap-2 mt-2">
            <Link href="/signup?role=ngo">
              <Button variant="link" className="w-full">
                Sign up as NGO
              </Button>
            </Link>
            <Link href="/signup?role=government">
              <Button variant="link" className="w-full">
                Sign up as Government
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
