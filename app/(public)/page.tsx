"use client";

import { loginUser } from "../../services/auth";
import { useRouter } from "next/navigation";
import React from "react";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const UserName = formData.get("UserName") as string;
    const Password = formData.get("Password") as string;

    try {
      const { role, user } = await loginUser({ UserName, Password });

      console.log("Logged in user:", user);
      alert("Login successful");

      if (role === "manager") {
        router.push("/manager");
      } else {
        router.push("/");
      }

    } catch (error) {
      alert("Invalid username or password");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-center">Login</h3>

      <input
        name="UserName"
        type="text"
        placeholder="UserName"
        className="form-control my-2"
        required
      />

      <input
        name="Password"
        type="password"
        placeholder="Password"
        className="form-control mb-3"
        required
      />

      <button type="submit" className="btn btn-primary w-100">
        Login
      </button>
    </form>
  );
}
