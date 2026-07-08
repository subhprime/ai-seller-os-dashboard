"use client";

import { AuthShell } from "@/components/shared/auth-shell";
import { AuthForm } from "@/components/shared/auth-form";
import { toast } from "@/hooks/use-toast";
import { signupSchema, type SignupValues } from "@/lib/validations/auth";

export default function SignupPage() {
  const handleSubmit = async (values: SignupValues) => {
    console.log("Signup payload", values);
    toast({
      title: "Signup flow ready",
      description: "Wire Supabase auth and onboarding persistence next.",
      variant: "success",
    });
  };

  return (
    <AuthShell
      title="Create your workspace"
      subtitle="Set up AI Seller OS for your ecommerce team and start growing across marketplaces."
      sideTitle="Turn seller chaos into a structured operating system."
      sideDescription="Bring your catalog, ads, finance, and support workflows into one modern SaaS dashboard powered by AI."
    >
      <AuthForm<SignupValues>
        schema={signupSchema}
        defaultValues={{
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
          companyName: "",
        }}
        fields={[
          { name: "fullName", label: "Full Name", placeholder: "Your full name" },
          { name: "companyName", label: "Business Name", placeholder: "Your business or brand" },
          { name: "email", label: "Work Email", type: "email", placeholder: "you@company.com" },
          { name: "password", label: "Password", type: "password", placeholder: "Create a strong password" },
          { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Re-enter password" },
        ]}
        submitLabel="Create Account"
        footerText="Already have an account?"
        footerLinkLabel="Sign in"
        footerHref="/login"
        onSubmit={handleSubmit}
      />
    </AuthShell>
  );
}
