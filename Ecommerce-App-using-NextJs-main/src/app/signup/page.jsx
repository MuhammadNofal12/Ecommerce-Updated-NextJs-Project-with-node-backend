import AuthLayout from "@/components/Auth/AuthLayout";
import SignupForm from "@/components/Auth/SignupForm";

export const metadata = {
  title: "Sign Up | Ecome",
  description: "Create a new account",
};

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to start shopping with us."
    >
      <SignupForm />
    </AuthLayout>
  );
}
