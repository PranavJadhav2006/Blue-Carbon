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

export function SignupForm({ role }: { role: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup success
    console.log("Signup submitted:", { name, email, password, role });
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
        <CardTitle className="text-xl">Sign Up {role ? `as ${role.toUpperCase()}` : ""}</CardTitle>
        <CardDescription>
          Enter your information to create an account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Max Robinson"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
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
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Create an account
          </Button>
          <Button variant="outline" className="w-full">
            Sign up with Google
          </Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <div className="flex flex-col gap-2 mt-2">
            <Link href="/login?role=ngo">
              <Button variant="link" className="w-full">
                Login as NGO
              </Button>
            </Link>
            <Link href="/login?role=government">
              <Button variant="link" className="w-full">
                Login as Government
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
