import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type AuthActionState = {
  errors: Record<string, string>;
  success: boolean;
};

interface Props {
  onSubmit: (data: {
    email: string;
    password: string;
  }) => Promise<AuthActionState>;
  title: string;
  buttonText: string;
  link?: { href: string; text: string };
}

export default function AuthForm({
  onSubmit,
  title,
  buttonText,
  link,
}: Props) {
  const [state, setState] = useState<AuthActionState>({
    errors: {},
    success: false,
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const result = await onSubmit({ email, password });
    setState(result);


    if (result.errors.email) {
      setEmail("")
    };

    if (result.errors.password) {
      setPassword("")
    };

    if (result.success) {
      navigate("/");
    };
  }

  return (
    <Card className="w-full max-w-sm p-4">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <CardHeader className="text-center">
          <img
            src="/images/auth-icon.jpg"
            alt="A lock icon"
            className="mx-auto rounded-full w-16 h-16"
          />
          <CardTitle>{title}</CardTitle>
          <CardDescription>Enter your details below</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              name="email"
              value={email}
              onChange={(e) => {setEmail(e.target.value);
                setState((prev) => ({
                  ...prev, errors: {...prev.errors, email:""}
                }))

              }}
              />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              name="password" 
              type="password"
              value={password}
              onChange={(e) => {setPassword(e.target.value);
                setState((prev) => ({
                  ...prev, errors: {...prev.errors, password:""}
                }))

              }}
              />
          </div>
        </CardContent>

        {Object.keys(state.errors).length > 0 && (
          <ul className="text-red-700 text-sm text-center">
            {Object.values(state.errors).map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        )}

        <CardFooter className="flex-col gap-3">
          <Button type="submit" className="w-full">
            {buttonText}
          </Button>

          {state.success && (
            <p className="text-green-600 text-sm">
              Success!
            </p>
          )}

          {link && (
            <Link
              to={link.href}
              className="text-sm underline underline-offset-4"
            >
              {link.text}
            </Link>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
