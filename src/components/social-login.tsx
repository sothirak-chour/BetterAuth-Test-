"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

type Provider = "google" | "github" | "facebook";

export default function SocialLogin() {
  const [loading, setLoading] = useState<Provider | null>(null);
  const [error, setError] = useState("");

  const handleLogin = async (provider: Provider) => {
    try {
      setLoading(provider);
      setError("");

      const { error } = await authClient.signIn.social({
        provider,
        callbackURL: "/dashboard",
      });

      if (error) {
        setError(error.message || "Login failed");
        setLoading(null);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(null);
    }
  };

  return (
    <div className="space-y-3">
      <Button
        variant="outline"
        className="w-full h-11"
        disabled={loading !== null}
        onClick={() => handleLogin("google")}
      >
        {loading === "google" ? "Redirecting..." : "Continue with Google"}
      </Button>

      <Button
        variant="outline"
        className="w-full h-11"
        disabled={loading !== null}
        onClick={() => handleLogin("github")}
      >
        {loading === "github" ? "Redirecting..." : "Continue with GitHub"}
      </Button>

      <Button
        variant="outline"
        className="w-full h-11"
        disabled={loading !== null}
        onClick={() => handleLogin("facebook")}
      >
        {loading === "facebook" ? "Redirecting..." : "Continue with Facebook"}
      </Button>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}