"use client";

import { useState } from "react";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setLoading(true);

    try {
      await fetch("/api/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: { "Content-Type": "application/json" },
      });

      setSuccess(true);
    } catch {
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white px-4 py-6">
      
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg p-5 sm:p-6 md:p-8 rounded-2xl border border-cyan-400/30 bg-black/60 backdrop-blur-md shadow-lg">

        
        <h2 className="text-xl sm:text-2xl font-semibold text-center mb-2">
          Forgot Password
        </h2>

        <p className="text-center text-gray-400 mb-5 sm:mb-6 text-sm sm:text-base">
          Enter your registered email
        </p>

        
        {success && (
          <Alert className="mb-4 border-green-500 text-sm">
            <AlertDescription>
              Check your email for a reset link
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          
         
          <div className="mb-4 sm:mb-5">
            <label className="text-xs sm:text-sm text-gray-300">
              Email
            </label>
            <Input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 bg-black border-gray-600 text-sm sm:text-base"
            />
          </div>

          
          <Button
            type="submit"
            className="w-full py-2.5 sm:py-2 text-sm sm:text-base bg-lime-400 text-black hover:bg-lime-300"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>

        <div className="text-center mt-4">
          <Link
            href="/login"
            className="text-xs sm:text-sm text-gray-400 hover:text-white"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}