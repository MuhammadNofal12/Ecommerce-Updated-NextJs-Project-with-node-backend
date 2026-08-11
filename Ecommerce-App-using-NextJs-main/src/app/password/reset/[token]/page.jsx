import AuthLayout from "@/components/Auth/AuthLayout";
import ResetPasswordForm from "@/components/Auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Enter your new password below."
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
