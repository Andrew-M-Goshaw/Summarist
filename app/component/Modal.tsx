"use client";

import type { FormEvent } from "react";
import {
  GoogleAuthProvider,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "../firebase/init";

type ModalProps = {
  onClose: () => void;
  redirectTo?: string;
};

export default function Modal({
  onClose,
  redirectTo = "/for-you",
}: ModalProps) {
  const router = useRouter();

  async function handleLogin(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    try {
      await signInWithEmailAndPassword(
        auth,
        String(data.get("email")),
        String(data.get("password")),
      );

      onClose();
      router.replace(redirectTo);
    } catch (error) {
      console.error("Email sign-in failed:", error);
      alert("Invalid email or password");
    }
  }

  async function handleGuestLogin(): Promise<void> {
    try {
      await signInAnonymously(auth);
      onClose();
      router.replace(redirectTo);
    } catch (error) {
      console.error("Guest sign-in failed:", error);
      alert("Guest sign-in failed. Please try again.");
    }
  }

  async function handleGoogleLogin(): Promise<void> {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);

      onClose();
      router.replace(redirectTo);
    } catch (error) {
      console.error("Google sign-in failed:", error);
      alert("Google sign-in failed. Please try again.");
    }
  }

  return (
    // auth wrapper
    <div className="fixed left-0 top-0 z-[9999] flex h-full w-full flex-col items-center justify-center bg-black/75">
      {/* auth */}
      <div className="relative z-[9999] mx-auto w-full max-w-[400px] rounded-lg bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)]">
        {/* auth content */}
        <div className="pt-12 px-8 pb-6">
          {/* auth title */}
          <h2 className="mb-6 text-center text-xl font-bold text-[#032b41]">
            Log in to Summarist
          </h2>
          <button
            type="button"
            onClick={handleGuestLogin}
            className="btn guest__btn--wrapper relative flex w-full min-w-[180px] h-10 items-center justify-center rounded bg-[#3a579d] text-white text-base transition-colors duration-200"
          >
            <figure className="absolute left-[2px] flex h-9 w-9 items-center justify-center rounded bg-transparent">
              <svg
                className="h-[24px] w-[24px]"
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 448 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M 224 256 c 70.7 0 128 -57.3 128 -128 S 294.7 0 224 0 S 96 57.3 96 128 s 57.3 128 128 128 Z m 89.6 32 h -16.7 c -22.2 10.2 -46.9 16 -72.9 16 s -50.6 -5.8 -72.9 -16 h -16.7 C 60.2 288 0 348.2 0 422.4 V 464 c 0 26.5 21.5 48 48 48 h 352 c 26.5 0 48 -21.5 48 -48 v -41.6 c 0 -74.2 -60.2 -134.4 -134.4 -134.4 Z"></path>
              </svg>
            </figure>
            <div className="null">Login as a Guest</div>
          </button>
          {/* auth separator */}
          <div className="auth__separator flex items-center my-4">
            <div className="auth__separator my-4 flex items-center before:block before:h-px before:flex-1 before:bg-[#bac8ce] before:content-[''] after:block after:h-px after:flex-1 after:bg-[#bac8ce] after:content-['']">
              {/* separator content - before */}
            </div>
            <span className="mx-6 text-sm font-medium text-[#394547]">or</span>
            <div className="auth__separator my-4 flex items-center before:block before:h-px before:flex-1 before:bg-[#bac8ce] before:content-[''] after:block after:h-px after:flex-1 after:bg-[#bac8ce] after:content-['']">
              {/* separator content - after */}
            </div>
          </div>
          {/* Google login */}
          <button
            className="btn google__btn--wrapper relative flex w-full h-10 min-w-[180px] items-center justify-center rounded bg-[#4285f4] text-base text-white transition-colors duration-200"
            type="button"
            onClick={handleGoogleLogin}
          >
            <figure className="absolute left-[2px] flex h-9 w-9 items-center justify-center rounded lg-white">
              <img
                src="/google.png"
                className="w-[24px] h-[24px]"
                loading="lazy"
                width="100"
                height="100"
              />
            </figure>
            <div className="null">Login with Google</div>
          </button>
          {/* auth separator */}
          <div className="auth__separator flex items-center my-4">
            <div className="auth__separator my-4 flex items-center before:block before:h-px before:flex-1 before:bg-[#bac8ce] before:content-[''] after:block after:h-px after:flex-1 after:bg-[#bac8ce] after:content-['']">
              {/* separator content - before */}
            </div>
            <span className="mx-6 text-sm font-medium text-[#394547]">or</span>
            <div className="auth__separator my-4 flex items-center before:block before:h-px before:flex-1 before:bg-[#bac8ce] before:content-[''] after:block after:h-px after:flex-1 after:bg-[#bac8ce] after:content-['']">
              {/* separator content - after */}
            </div>
          </div>
          {/* login form */}
          <form
            className="auth__main--form flex flex-col gap-4"
            onSubmit={handleLogin}
          >
            {/* form fields */}
            <input
              className="h-10 border-2 border-[#bac8ce] rounded text-[#394547] px-3 outline-none"
              name="email"
              type="email"
              placeholder="Email Address"
              required
            />
            <input
              className="h-10 border-2 border-[#bac8ce] rounded text-[#394547] px-3 outline-none"
              name="password"
              type="password"
              placeholder="Password"
              required
            />
            <button
              className="flex h-10 w-[100px] min-w-[180px] items-center justify-center rounded bg-[#2b9d7c] text-[#032b41] text-base transition-colors duration-200"
              type="submit"
            >
              Login
            </button>
          </form>
        </div>
        <a className="mx-auto mb-4 block w-fit cursor-pointer text-center text-sm font-light text-[#116be9]">
          Forgot password?
        </a>
        <button className="auth__switch--btn h-10 w-full rounded-b bg-[#f1f6f4] text-center text-base font-light text-[#116be9]">
          Don&apos;t have an account?
        </button>
        {/* Modal close button */}
        <button
          className="auth__close--btn absolute right-3 top-3 flex cursor-pointer transition-opacity duration-200"
          onClick={onClose}
          type="button"
        >
          <svg
            className="w-7 h-7"
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 6.2253 4.81108 C 5.83477 4.42056 5.20161 4.42056 4.81108 4.81108 C 4.42056 5.20161 4.42056 5.83477 4.81108 6.2253 L 10.5858 12 L 4.81114 17.7747 C 4.42062 18.1652 4.42062 18.7984 4.81114 19.1889 C 5.20167 19.5794 5.83483 19.5794 6.22535 19.1889 L 12 13.4142 L 17.7747 19.1889 C 18.1652 19.5794 18.7984 19.5794 19.1889 19.1889 C 19.5794 18.7984 19.5794 18.1652 19.1889 17.7747 L 13.4142 12 L 19.189 6.2253 C 19.5795 5.83477 19.5795 5.20161 19.189 4.81108 C 18.7985 4.42056 18.1653 4.42056 17.7748 4.81108 L 12 10.5858 L 6.2253 4.81108 Z"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
