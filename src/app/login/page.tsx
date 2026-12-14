import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-purple-700 to-pink-600">
          Loading...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}