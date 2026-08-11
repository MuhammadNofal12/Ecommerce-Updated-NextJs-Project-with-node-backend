"use client";

import AuthLayout from "@/components/Auth/AuthLayout";
import LoginForm from "@/components/Auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Login"
      subtitle="Sign in to your account to continue shopping."
    >
      <LoginForm />
    </AuthLayout>
  );
}
