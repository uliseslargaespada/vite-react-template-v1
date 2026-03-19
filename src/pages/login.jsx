/**
 * Login page.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "@/lib/api/auth.js";
import { useAuth } from "@/auth/auth-context.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Button } from "@/components/ui/button.jsx";

export function LoginPage() {
  const navigate = useNavigate();
  const { login: setToken } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Create a handler for the CTA
  const loginHandler = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await login({ email, password });
      setToken(result.data.token);
      navigate("/");
    } catch (err) {
      setError(err?.message ?? "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {error ? (
            <div className="rounded-md border border-[hsl(var(--destructive))] p-3 text-sm">
              {error}
            </div>
          ) : null}

          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <Button
            className="w-full"
            disabled={loading}
            onClick={loginHandler}
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>

          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            No account? <Link className="underline" to="/register">Register</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
