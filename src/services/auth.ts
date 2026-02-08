export type AuthActionState = {
  errors: Record<string, string>;
  success: boolean;
};

export async function signup(data: {
  email: string;
  password: string;
}): Promise<AuthActionState> {
  const { email, password } = data;

  const errors: Record<string, string> = {};

  if (!email.includes("@")) {
    errors.email = "Please enter a valid email address!";
  }

  if (password.trim().length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, success: false };
  }


  return { errors: {}, success: true };
}

export async function login(data: {
  email: string;
  password: string;
}): Promise<AuthActionState> {
  const { email, password } = data;

  const errors: Record<string, string> = {};

  if (!email.includes("@")) {
    errors.email = "Please enter a valid email address!";
  }

  if (password.trim().length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, success: false };
  }

  return { errors: {}, success: true };
}
