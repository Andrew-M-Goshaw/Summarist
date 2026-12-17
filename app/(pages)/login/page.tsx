"use client";

import { useState } from "react";
import Modal from "@/app/component/Modal";
import PageLayout from "../PageLayout";

export default function Login() {
  const [modalOpen, setModalOpen] = useState(false);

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
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex h-10 w-[100px] min-w-[180px] items-center justify-center rounded bg-[#00fc76] text-[#032b41] text-base transition-colors duration-200"
            >
              Login
            </button>
            {modalOpen && <Modal onClose={() => setModalOpen(false)} />}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
