"use client";

import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/shared/auth-shell";
import { AuthForm } from "@/components/shared/auth-form";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/hooks/use-toast";
import { signupSchema, type SignupValues } from "@/lib/validations/auth";

export default function SignupPage() {
  const router = useRouter();

  const supabase = createClient();
  const isSupabaseConfigured = supabase !== null;

  const handleSubmit = async (values: SignupValues) => {
    if (!isSupabaseConfigured) {
      toast({
        title: "Demo Mode",
        description: "Supabase is not configured yet. Opening login page.",
        variant: "success",
      });

      router.push("/login");
      return;
    }

    const { error } = await supabase!.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: values.fullName,
          company_name: values.companyName,
        },
      },
    });

    if (error) {
      toast({
        title: "Signup Failed",
        description: error.message,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Account Created",
      description: "Please check your email to verify your account.",
      variant: "success",
    });

    router.push("/login");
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
          companyName: "",
          email: "",
          password: "",
          confirmPassword: "",
        }}
        fields={[
          {
            name: "fullName",
            label: "Full Name",
            placeholder: "Your full name",
          },
          {
            name: "companyName",
            label: "Business Name",
            placeholder: "Your business or brand",
          },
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
            placeholder: "Create a strong password",
          },
          {
            name: "confirmPassword",
            label: "Confirm Password",
            type: "password",
            placeholder: "Re-enter password",
          },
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