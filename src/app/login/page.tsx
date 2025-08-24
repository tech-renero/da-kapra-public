// import { GalleryVerticalEnd } from "lucide-react";

import { LoginForm } from "@/components/login-form";
import Link from "next/link";
import Image from "next/image";
export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="flex justify-center items-center">
          {/* Logo */}
          <Image
            src="/logo.svg"
            alt="Da-Kapda Logo"
            width={120}
            height={70}
            className="object-contain"
          />{" "}
        </Link>

        <LoginForm />
      </div>
    </div>
  );
}
