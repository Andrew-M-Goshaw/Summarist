"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Modal from "@/app/component/Modal";
import PageLayout from "../PageLayout";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "../../firebase/init";

export default function Settings() {
  const [modalOpen, setModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const subscription = "premium";

  useEffect(() => {
    // Subscribe to Firebase auth changes; unsubscribe when this page unmounts.
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <PageLayout>
      <main className="w-full py-10">
        <div className="mx-auto w-full max-w-[1070px] px-6">
          <h1 className="mb-8 border-b border-[#e1e7ea] pb-4 text-left text-2xl font-bold text-[#032b41] min-[769px]:text-[32px]">
            Settings
          </h1>

          {!user ? (
            <section className="mx-auto flex flex-col items-center py-8 text-center max-w-[460px]">
              <Image
                src="/login.png"
                alt="Person logging in on a laptop"
                width={460}
                height={460}
                className="mb-6 h-auto max-w-full"
              />

              <p className="mb-4 text-lg font-bold text-[#032b41]">
                Log in to your account to see your details.
              </p>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full max-w-[150px] rounded bg-[#2bd576] px-6 py-2 text-[#032b41] hover:bg-[#23c56a]"
              >
                Login
              </button>

              {modalOpen && (
                <Modal
                  onClose={() => setModalOpen(false)}
                  redirectTo="/settings"
                />
              )}
            </section>
          ) : (
            <section>
              <div className="mb-8 flex flex-col items-start gap-2 border-b border-[#e1e7ea] pb-6">
                <h2 className="text-[18px] font-bold text-[#032b41]">
                  Your Subscription plan
                </h2>

                <p className="text-[#032b41]">{subscription || "Basic"}</p>

                {!subscription && (
                  <Link
                    href="./sales"
                    className="mt-1 rounded bg-[#2bd576] px-4 py-2 text-[#032b41] hover:bg-[#23c56a]"
                  >
                    Upgrade to Premium
                  </Link>
                )}
              </div>

              <div className="flex flex-col items-start gap-2 border-b border-[#e1e7ea] pb-6">
                <h2 className="text-[18px] font-bold text-[#032b41]">Email</h2>
                <p className="text-[#032b41]">{user.email}</p>
              </div>
            </section>
          )}
        </div>
      </main>
    </PageLayout>
  );
}
