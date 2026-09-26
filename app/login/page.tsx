"use client";

import { AuthShell } from "@/components/shared/auth-shell";
import { AuthForm } from "@/components/shared/auth-form";
import { toast } from "@/hooks/use-toast";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";

export default function LoginPage() {
  const handleSubmit = async (values: LoginValues) => {
    console.log("Login payload", values);
    toast({
      title: "Login flow ready",
      description: "Connect Supabase auth credentials to enable live sign in.",
      variant: "success",
    });
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access your AI-powered commerce operating system."
      sideTitle="Stay on top of seller performance every day."
      sideDescription="Monitor orders, ad opportunities, catalog issues, and team operations from one focused workspace."
    >
      <AuthForm<LoginValues>
        schema={loginSchema}
        defaultValues={{ email: "", password: "" }}
        fields={[
          { name: "email", label: "Work Email", type: "email", placeholder: "you@company.com" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter your password" },
        ]}
        submitLabel="Sign In"
        footerText="Don�t have an account?"
        footerLinkLabel="Create one"
        footerHref="/signup"
        helperLinkLabel="Forgot password?"
        helperHref="/forgot-password"
        onSubmit={handleSubmit}
      />
    </AuthShell>
  );
}
