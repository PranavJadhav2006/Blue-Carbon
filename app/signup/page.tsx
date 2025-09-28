"use client";

import { SignupForm } from "@/components/auth/signup-form";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/header"; // New import
import { Footer } from "@/components/layout/footer"; // New import

export default function SignupPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "";

  return (
    <div className="flex flex-col min-h-screen bg-background"> {/* Changed to flex-col */}
      <Header />
      <main className="flex-grow flex items-center justify-center py-12"> {/* Added main for content */}
        <SignupForm role={role} />
      </main>
      <Footer />
    </div>
  );
}
