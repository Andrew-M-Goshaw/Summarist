"use client";

import { FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/init";
import { useRouter } from "next/navigation";
import PageLayout from "../PageLayout";
import Link from "next/link";

export default function Login() {
  return (
    <PageLayout>
      <div className="mx-auto w-full max-w-[1070px] px-6">
        {/* container */}
        <div className="w-full py-10">
          {/* settings login wrapper */}
          <div className="mx-auto flex max-w-[460px] flex-col items-center">
            <img className="h-full w-full" src="/login.png" alt="..." />
            <p className="mb-4 text-center text-2xl font-bold text-[#032b41]">
              Log in to your account to see your library.
            </p>
            <Link
              href="/Modal"
              className="flex h-10 w-[100px] min-w-[180px] items-center justify-center rounded bg-[#00fc76] text-[#032b41] text-base transition-colors duration-200"
              type="submit"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
