"use client";

import { AuthShell } from "@/components/shared/auth-shell";
import { AuthForm } from "@/components/shared/auth-form";
import { toast } from "@/hooks/use-toast";
import { forgotPasswordSchema, type ForgotPasswordValues } from "@/lib/validations/auth";

export default function ForgotPasswordPage() {
  const handleSubmit = async (values: ForgotPasswordValues) => {
    console.log("Forgot password payload", values);
    toast({
      title: "Reset link flow ready",
      description: "Connect Supabase password reset email to enable this flow.",
      variant: "success",
    });
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your registered email and we'll send a secure reset link."
      sideTitle="Fast account recovery for your seller team."
      sideDescription="Keep your operations moving with a secure authentication experience built for growing ecommerce businesses."
    >
      <AuthForm<ForgotPasswordValues>
        schema={forgotPasswordSchema}
        defaultValues={{ email: "" }}
        fields={[
          { name: "email", label: "Registered Email", type: "email", placeholder: "you@company.com" },
        ]}
        submitLabel="Send Reset Link"
        footerText="Remembered your password?"
        footerLinkLabel="Go back to login"
        footerHref="/login"
        onSubmit={handleSubmit}
      />
    </AuthShell>
  );
}

