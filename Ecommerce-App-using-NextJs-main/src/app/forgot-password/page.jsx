import AuthLayout from "@/components/Auth/AuthLayout";
import ForgotPasswordForm from "@/components/Auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email address and we'll help you reset your password."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
