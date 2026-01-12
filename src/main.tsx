import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App.tsx";
import "./index.css";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

console.log("Clerk Key Present:", !!PUBLISHABLE_KEY);
console.log("Clerk Key Prefix:", PUBLISHABLE_KEY?.substring(0, 8));

if (!PUBLISHABLE_KEY) {
  console.error("CRITICAL: VITE_CLERK_PUBLISHABLE_KEY is missing in environment variables.");
  throw new Error("Missing Publishable Key");
}

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
    <App />
  </ClerkProvider>
);
