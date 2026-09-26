"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import { AuthShell } from "@/components/shared/auth-shell";
import { AuthForm } from "@/components/shared/auth-form";

import { toast } from "@/hooks/use-toast";

import {
  loginSchema,
  type LoginValues,
} from "@/lib/validations/auth";

export default function LoginPage() {
  const router = useRouter();

  const supabase = createClient();
  const isSupabaseConfigured = supabase !== null;

  const handleSubmit = async (values: LoginValues) => {
    if (!isSupabaseConfigured) {
      toast({
        title: "Demo Mode",
        description: "Supabase is not configured yet. Opening dashboard.",
        variant: "success",
      });

      router.push("/dashboard");
      return;
    }

    const { error } = await supabase!.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Login Successful",
      description: "Welcome back to AI Seller OS.",
      variant: "success",
    });

    router.push("/dashboard");
    router.refresh();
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
        defaultValues={{
          email: "",
          password: "",
        }}
        fields={[
          {
            name: "email",
            label: "Work Email",
            type: "email",
            placeholder: "you@company.com",
          },
          {
            name: "password",
            label: "Password",
            type: "password",
            placeholder: "Enter your password",
          },
        ]}
        submitLabel="Sign In"
        footerText="Don't have an account?"
        footerLinkLabel="Create one"
        footerHref="/signup"
        helperLinkLabel="Forgot password?"
        helperHref="/forgot-password"
        onSubmit={handleSubmit}
      />
    </AuthShell>
  );
}