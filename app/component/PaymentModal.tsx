"use client";

import { useState } from "react";

type PaymentModalProps = {
  onClose: () => void;
  selectedPlan: "yearly" | "monthly";
};

export default function PaymentModal({
  onClose,
  selectedPlan,
}: PaymentModalProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-title"
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close payment dialog"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        >
          ✕
        </button>

        <p className="text-sm font-medium text-[rgb(43,224,128)]">
          <b>Secure checkout demo</b>
        </p>
        <h2
          id="payment-title"
          className="mt-1 text-2xl font-bold text-gray-900"
        >
          Complete your order
        </h2>

        <div className="mt-5 rounded-xl bg-gray-50 p-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Example purchase</span>
            <span>$24.00</span>
          </div>
          <div className="mt-3 flex justify-between border-t border-gray-200 pt-3 font-semibold text-gray-900">
            <span>Total</span>
            <span>$24.00</span>
          </div>
        </div>

        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Demo only — no payment will be processed. Don’t enter real card
          details.
        </p>

        {submitted ? (
          <p
            role="status"
            className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800"
          >
            Demo checkout submitted. No payment was made.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Cardholder name
              <input
                required
                autoComplete="off"
                placeholder="Example Name"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Card number
              <input
                required
                inputMode="numeric"
                autoComplete="off"
                placeholder="0000 0000 0000 0000"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="block text-sm font-medium text-gray-700">
                Expiration date
                <input
                  required
                  autoComplete="off"
                  placeholder="MM/YY"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Security code
                <input
                  required
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="CVV"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-gray-700">
              Billing ZIP / postal code
              <input
                required
                autoComplete="off"
                placeholder="00000"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-[rgb(43,224,128)] px-4 py-3 font-semibold text-white hover:bg-[rgb(14,136,71)] focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2"
            >
              Submit demo checkout
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
