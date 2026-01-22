"use client";

import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

interface LoginPayload {
  UserName: string;
  Password: string;
}

interface DecodedToken {
  data: {
    UserName: string;
    UserRole: string;
    UserID: number;
    RestaurantID: number;
    Password: string;
  };
}
  
export async function loginUser({ UserName, Password }: LoginPayload) {
  const response = await fetch(
    "https://resback.sampaarsh.cloud/users/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ UserName, Password }),
    }
  );

  const result = await response.json();

  if (!response.ok || result.error) {
    throw new Error(result.message || "Login failed");
  }

  const token = result.data.token;

  const decodedToken = jwtDecode<DecodedToken>(token);
  const userRole = decodedToken.data.UserRole;

  localStorage.setItem("token", token);

  return {
    token,
    user: decodedToken,
    role: userRole,
  };

}