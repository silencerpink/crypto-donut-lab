import React from "react";
import type { Route } from "./+types/auth";
import { Link } from "react-router";
import { Card, CardContent, CardHeader } from "~/components/ui/card/card";
import { Button } from "~/components/ui/button/button";
import { Input } from "~/components/ui/input/input";
import { Label } from "~/components/ui/label/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs/tabs";
import { LogIn, UserPlus } from "lucide-react";
import styles from "./auth.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign In - CryptoDonut Lab" },
    { name: "description", content: "Sign in to access your personalized crypto dashboard." },
  ];
}

export default function Auth() {
  const [loginEmail, setLoginEmail] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [registerEmail, setRegisterEmail] = React.useState("");
  const [registerPassword, setRegisterPassword] = React.useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = React.useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login:", { loginEmail, loginPassword });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Register:", { registerEmail, registerPassword, registerConfirmPassword });
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Card className={styles.card}>
          <CardHeader>
            <div className={styles.header}>
              <div className={styles.logo}>🍩</div>
              <h1 className={styles.title}>Welcome to CryptoDonut Lab</h1>
              <p className={styles.subtitle}>Your personal cryptocurrency dashboard</p>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className={styles.tabs}>
              <TabsList style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                <TabsTrigger value="login">
                  <LogIn style={{ width: "16px", height: "16px", marginRight: "var(--space-2)" }} />
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="register">
                  <UserPlus style={{ width: "16px", height: "16px", marginRight: "var(--space-2)" }} />
                  Register
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className={styles.form}>
                  <div className={styles.formField}>
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your@email.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.formField}>
                    <Label htmlFor="login-password">Password</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.formActions}>
                    <Button type="submit" size="lg">
                      <LogIn />
                      Sign In
                    </Button>
                    <Button type="button" variant="link" size="sm">
                      Forgot password?
                    </Button>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className={styles.form}>
                  <div className={styles.formField}>
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="your@email.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.formField}>
                    <Label htmlFor="register-password">Password</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.formField}>
                    <Label htmlFor="register-confirm-password">Confirm Password</Label>
                    <Input
                      id="register-confirm-password"
                      type="password"
                      placeholder="••••••••"
                      value={registerConfirmPassword}
                      onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.formActions}>
                    <Button type="submit" size="lg">
                      <UserPlus />
                      Create Account
                    </Button>
                  </div>
                </form>
              </TabsContent>
            </Tabs>

            <div className={styles.footer}>
              <Link to="/" className={styles.footerLink}>
                ← Back to Home
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
