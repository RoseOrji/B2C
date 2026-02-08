import AuthForm from "@/components/AuthForm";
import { login } from "@/services/auth";

export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <AuthForm
        onSubmit={login}
        title="Welcome Back"
        buttonText="Log In"
        link={{ href: "/signup", text: "Create a new account" }}
      />
    </div>
  );
}
