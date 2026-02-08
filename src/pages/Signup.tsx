import AuthForm from "@/components/AuthForm";
import { signup } from "@/services/auth";

export default function Signup() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <AuthForm
        onSubmit={signup}
        title="Create your account"
        buttonText="Create account"
        link={{ href: "/login", text: "Login with existing account" }}
      />
    </div>
  );
}
