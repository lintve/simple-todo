import { loginResponse } from "./types.ts";
const BASE_URL = "http://localhost:3000/api";

export async function login(
  email: string,
  password: string,
): Promise<loginResponse> {
  const response = await fetch(`${BASE_URL / login}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/js",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Innlogging feilet");
  }

  return response.json();
}
