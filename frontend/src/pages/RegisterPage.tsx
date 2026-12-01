/**
 * Register page.
 * Uses AuthLayout + design system components (Input, Button, Alert).
 * Single concern: register form.
 */

import { useState } from "react";
import { AuthLayout } from "../components/layout/AuthLayout";
import { Input } from "../components";
import { Button } from "../components";
import { Alert } from "../components";

export function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);
    // TODO: call API auth/register
    // if (response.ok) redirect to login
    // setError("Email sudah digunakan");
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="name"
          label="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={error}
        />
        <Input
          id="email"
          type="email"
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
        />
        <Input
          id="password"
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={error}
        />
        <Button type="submit">Daftar</Button>
        {error && <Alert variant="error">{error}</Alert>}
        <p className="text-sm text-slate-500 mt-2">
          Sudah punya akun?{" "}
          <a href="/login" className="font-medium text-blue-600 underline">
            Masuk
          </a>
        </p>
      </form>
    </AuthLayout>
  );
}