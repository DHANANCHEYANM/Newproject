"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validatePassword = (pwd: string) => {
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(pwd);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Invalid or expired token");
      return;
    }

    if (!validatePassword(password)) {
      setError(
        "Password must be at least 8 characters, include 1 uppercase and 1 number"
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Invalid or expired token");

      setSuccess(true);

      setTimeout(() => {
        router.push("/login?message=Password updated");
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white px-4 py-6">
      
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg p-5 sm:p-6 md:p-8 rounded-2xl border border-cyan-400/30 bg-black/60 backdrop-blur-md shadow-lg">

    
        <h2 className="text-xl sm:text-2xl font-semibold text-center mb-2">
          Reset Password
        </h2>

        <p className="text-center text-gray-400 mb-5 sm:mb-6 text-sm sm:text-base">
          Enter your new password
        </p>

       
        {error && (
          <Alert className="mb-4 border-red-500 text-sm">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        
        {success && (
          <Alert className="mb-4 border-green-500 text-sm">
            <AlertDescription>
              Password updated successfully. Redirecting...
            </AlertDescription>
          </Alert>
        )}

        
        {!success && (
          <form onSubmit={handleSubmit}>
            
            
            <div className="mb-4">
              <label className="text-xs sm:text-sm text-gray-300">
                New Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 bg-black border-gray-600 text-sm"
              />
            </div>

           
            <div className="mb-4">
              <label className="text-xs sm:text-sm text-gray-300">
                Confirm Password
              </label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="mt-1 bg-black border-gray-600 text-sm"
              />
            </div>

           
            <Button
              type="submit"
              className="w-full py-2 text-sm sm:text-base bg-lime-400 text-black hover:bg-lime-300"
              disabled={loading}
            >
              {loading ? "Updating..." : "Reset Password"}
            </Button>
          </form>
        )}

     
        <div className="text-center mt-4">
          <Link
            href="/forgot-password"
            className="text-xs sm:text-sm text-gray-400 hover:text-white"
          >
            Back to Forgot Password
          </Link>
        </div>
      </div>
    </div>
  );
}