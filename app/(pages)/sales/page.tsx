"use client";

import React from "react";
import { useState } from "react";
import Modal from "@/app/component/Modal";

type ModalProps = {
  onClose: () => void;
  onLoginSuccess: () => void;
};

export function ModalProps({ onClose, onLoginSuccess }: ModalProps) {
  return (
    <div>
      {/* Your login form goes here */}
      <button onClick={onLoginSuccess}>Log in</button>
      <button onClick={onClose}>Close</button>
    </div>
  );
}

const Sales = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  //Replace these placeholders with your app's real auth and navigation logic.
  const isLoggedIn = false;

  const handleContinue = () => {
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      return;
    }

    continueToCheckout(selectedPlan);
  };

  const handleLoginSuccess = () => {
    setIsLoginOpen(false);
    continueToCheckout(selectedPlan);
  };

  const continueToCheckout = (plan) => {
    //Send the user to checkout, or start your subscription flow.
    // Pass `plan` so checkout knows whether yearly or monthly was selected.
  };

  return (
    <main>
      {/* wrapper */}
      <div className="relative flex flex-col transition-[width] duration-300 ml-0 w-full">
        {/* plan */}
        <div className="w-full">
          {/* plan header wrapper */}
          <div
            className="relative w-full text-center pt-12 mb-6
         before:content-[''] before:absolute before:top-0 before:left-0
         before:z-[-1] before:w-full before:h-full before:bg-[#032b41]
         before:rounded-br-[16rem] before:rounded-bl-[16rem]
         max-[768px]:before:rounded-br-none max-[768px]:before:rounded-bl-none"
          >
            {/* plan header */}
            <div className="mx-auto max-w-[1000px] px-6 py-0 text-white">
              <h2 className="text-[48px] font-bold mb-[40px] max-[768px]:text-[26px] max-[768px]:mb-[32px]">
                Get unlimited access to many amazing books to read
              </h2>
              <h3 className="text-[20px] mb-8 max-[768px]:text-[16px]">
                Turn ordinary moments into amazing learning opportunities
              </h3>
              {/* plan img mask */}
              <figure className="flex justify-center max-w-[340px] mx-auto rounded-t-[180px] overflow-hidden">
                <img src={"/pricing-top.png"} className="w-full h-full" />
              </figure>
            </div>
          </div>
          {/* row */}
          <div className="w-full max-w-[1070px] mx-auto px-6 py-0">
            {/* container */}
            <div className="w-full py-10">
              {/* plan features wrapper */}
              <div className="grid grid-cols-3 justify-items-center text-center max-w-[800px] gap-6 mx-auto mb-14 max-[768px]:grid-cols-1">
                {/* plan features */}
                <div className="">
                  {/* plan features icon */}
                  <figure className="flex justify-center text-[rgb(3,43,65)] mb-3">
                    <svg
                      className="w-[60px] h-[60px]"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox=" 0 0 1024 1024"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 854.6 288.7 c 6 6 9.4 14.1 9.4 22.6 V 928 c 0 17.7 -14.3 32 -32 32 H 192 c -17.7 0 -32 -14.3 -32 -32 V 96 c 0 -17.7 14.3 -32 32 -32 h 424.7 c 8.5 0 16.7 3.4 22.7 9.4 l 215.2 215.3 Z M 790.2 326 L 602 137.8 V 326 h 188.2 Z M 320 482 a 8 8 0 0 0 -8 8 v 48 a 8 8 0 0 0 8 8 h 384 a 8 8 0 0 0 8 -8 v -48 a 8 8 0 0 0 -8 -8 H 320 Z m 0 136 a 8 8 0 0 0 -8 8 v 48 a 8 8 0 0 0 8 8 h 184 a 8 8 0 0 0 8 -8 v -48 a 8 8 0 0 0 -8 -8 H 320 Z"></path>
                    </svg>
                  </figure>
                  {/* plan features text */}
                  <div className="text-[rgb(57,69,71)] leading-[1.5]">
                    <b>Key ideas in few min</b> with many books to read
                  </div>
                </div>
                <div className="">
                  {/* plan features icon */}
                  <figure className="flex justify-center text-[rgb(3,43,65)] mb-3">
                    <svg
                      className="w-[60px] h-[60px]"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.ord/2000/svg"
                    >
                      <g>
                        <path fill="none" d="M 0 0 H 24 V 24 H 0 Z"></path>
                        <path d="M 21 3 v 2 c 0 3.866 -3.134 7 -7 7 h -1 v 1 h 5 v 7 c 0 1.105 -0.895 2 -2 2 H 8 c -1.105 0 -2 -0.895 -2 -2 v -7 h 5 v -3 c 0 -3.866 3.134 -7 7 -7 h 3 Z M 5.5 2 c 2.529 0 4.765 1.251 6.124 3.169 C 10.604 6.51 10 8.185 10 10 v 1 h -0.5 C 5.358 11 2 7.642 2 3.5 V 2 h 3.5 Z"></path>
                      </g>
                    </svg>
                  </figure>
                  {/* plan features text */}
                  <div className="text-[rgb(57,69,71)] leading-[1.5]">
                    <b>3 million</b> people growing with Summarist everyday
                  </div>
                </div>
                <div className="">
                  {/* plan features icon */}
                  <figure className="flex justify-center text-[rgb(3,43,65)] mb-3">
                    <svg
                      className="w-[60px] h-[60px]"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 640 512"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 434.7 64 h -85.9 c -8 0 -15.7 3 -21.6 8.4 l -98.3 90 c -0.1 0.1 -0.2 0.3 -0.3 0.4 c -16.6 15.6 -16.3 40.5 -2.1 56 c 12.7 13.9 39.4 17.6 56.1 2.7 c 0.1 -0.1 0.3 -0.1 0.4 -0.2 l 79.9 -73.2 c 6.5 -5.9 16.7 -5.5 22.6 1 c 6 6.5 5.5 16.6 -1 22.6 l -26.1 23.9 L 504 313.8 c 2.9 2.4 5.5 5 7.9 7.7 V 128 l -54.6 -54.6 c -5.9 -6 -14.1 -9.4 -22.6 -9.4 Z M 544 128.2 v 223.9 c 0 17.7 14.3 32 32 32 h 64 V 128.2 h -96 Z m 48 223.9 c -8.8 0 -16 -7.2 -16 -16 s 7.2 -16 16 -16 s 16 7.2 16 16 s -7.2 16 -16 16 Z M 0 384 h 64 c 17.7 0 32 -14.3 32 -32 V 128.2 H 0 V 384 Z m 48 -63.9 c 8.8 0 16 7.2 16 16 s -7.2 16 -16 16 s -16 -7.2 -16 -16 c 0 -8.9 7.2 -16 16 -16 Z m 435.9 18.6 L 334.6 217.5 l -30 27.5 c -29.7 27.1 -75.2 24.5 -101.7 -4.4 c -26.9 -29.4 -24.8 -74.9 4.4 -101.7 L 289.1 64 h -83.8 c -8.5 0 -16.6 3.4 -22.6 9.4 L 128 128 v 223.9 h 18.3 l 90.5 81.9 c 27.4 22.3 67.7 18.1 90 -9.3 l 0.2 -0.2 l 17.9 15.5 c 15.9 13 39.4 10.5 52.3 -5.4 l 31.4 -38.6 l 5.4 4.4 c 13.7 11.1 33.9 9.1 45 -4.7 l 9.5 -11.7 c 11.2 -13.8 9.1 -33.9 -4.6 -45.1 Z"></path>
                    </svg>
                  </figure>
                  {/* plan features text */}
                  <div className="text-[rgb(57,69,71)] leading-[1.5]">
                    <b>Precise recommendations</b> collections curated by
                    experts
                  </div>
                </div>
              </div>
              {/* section title */}
              <h2 className="text-[rgb(3,43,65)] text-center mb-8 font-bold max-[768px]:text-[24px]">
                Choose the plan that fits you
              </h2>
              {/* plan card - active */}
              <button
                type="button"
                aria-pressed={selectedPlan === "yearly"}
                onClick={() => setSelectedPlan("yearly")}
                className={`flex flex-col items-center justify-center gap-6 rounded-[4px] border-4 p-6 mx-auto cursor-pointer
    ${selectedPlan === "yearly" ? "border-[rgb(43,224,128)]" : "border-[rgb(186,200,206)]"}`}
              >
                {/* plan card circle */}
                <div className="relative w-6 h-6 flex items-center justify-center rounded-full border-2 border-solid border-black">
                  {/* plan card dot */}
                  <div className="absolute w-[6px] h-[6px] bg-black rounded-full"></div>
                  {/* plan card content */}
                </div>
                <div className=""></div>
                {/* plan card title */}
                <div className="font-semibold text-[rgb(3,43,65)] mb-2 max-[768px]:text-[16px]">
                  Premium Plus Yearly
                </div>
                {/* plan price */}
                <div className="text-[24px] font-bold text-[rgb(3,43,65)] mb-2 max-[768px]:text-[20px]">
                  $99.99/year
                </div>
                {/* plan card text */}
                <div className="text-[rgb(107,117,123)] text-[14px] max-[768px]:text-[12px]">
                  7-day free trial included
                </div>
              </button>
              {/* plan card separator */}
              <div className="flex items-center text-[14px] text-[rgb(107,117,123)] max-w-[240px] gap-2 my-6 mx-auto">
                {/* separator - or */}
                <div className="flex items-center gap-2 max-w-[240px] my-6 mx-auto text-[14px] text-[rgb(107,117,123)] before:content-[''] before:flex-grow before:h-px before:bg-[rgb(186,200,206)] after:content-[''] after:flex-grow after:h-px after:bg-[rgb(186,200,206)]">
                  or
                </div>
              </div>
              {/* plan card */}
              <button
                type="button"
                aria-pressed={selectedPlan === "monthly"}
                onClick={() => setSelectedPlan("monthly")}
                className={`flex flex-col items-center justify-center gap-6 rounded-[4px] border-4 p-6 mx-auto cursor-pointer
    ${selectedPlan === "monthly" ? "border-[rgb(43,224,128)]" : "border-[rgb(186,200,206)]"}`}
              >
                {/* plan card circle */}
                <div className="relative w-6 h-6 flex items-center justify-center rounded-full border-2 border-solid border-black"></div>
                {/* plan card content */}
                <div className="">
                  {/* plan card title */}
                  <div className="font-semibold text-[rgb(3,43,65)] mb-2 max-[768px]:text-[16px]">
                    Premium Monthly
                  </div>
                  {/* plan price */}
                  <div className="text-[24px] font-bold text-[rgb(3,43,65)] mb-2 max-[768px]:text-[20px]">
                    $9.99/month
                  </div>
                  {/* plan card text */}
                  <div className="text-[rgb(107,117,123)] text-[14px] max-[768px]:text-[12px]">
                    No trial included
                  </div>
                </div>
              </button>
              {/* plan card CTA */}
              <div className="sticky bottom-0 z-[1] flex flex-col items-center bg-white py-8 gap-4">
                {/* CTA button */}
                <span className="">
                  <button
                    type="button"
                    className="cursor-pointer outline-none border-0 bg-[rgb(43,217,124)] text-[rgb(3,43,65)] h-10 w-[300px] min-w-[180px] text-base flex items-center justify-center rounded-[4px] transition-[background-color] duration-200"
                    onClick={handleContinue}
                  >
                    <span className="">Start your 7-day free trial</span>
                  </button>
                </span>

                {/* Login Modal Logic */}
                {isLoginOpen && (
                  <Modal
                    onClose={() => setIsLoginOpen(false)}
                    onLoginSuccess={handleLoginSuccess}
                  />
                )}

                {/* disclaimer */}
                <p className="text-[12px] text-[rgb(107,117,123)] text-center">
                  Cancel your trial at any time before it ends, and you
                  won&apos;t be charged.
                </p>
              </div>

              {/* FAQ wrapper */}
              <div className="box-border font-[Roboto,sans-serif] m-0 p-0">
                {/* First Accordian Card */}
                <div className="mb-2 border-b border-solid border-[rgb(221,221,221)] overflow-hidden">
                  {/* accordian card header */}
                  <button
                    type="button"
                    className="flex justify-between items-center cursor-pointer py-6 gap-2"
                    onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                    aria-expanded={openFaq === 0}
                  >
                    {/* accordian card title */}
                    <span className="font-medium relative mb-0 text-[rgb(3,43,65)] transition-[0.3s] max-[768px]:text-[20px]">
                      How does the free 7-day trial work?
                    </span>
                    {/* accordian icon */}
                    <svg
                      className={`w-6 h-6 min-w-6 transition-transform duration-300 ${
                        openFaq === 0 ? "rotate-180" : ""
                      }`}
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 1.646 4.646 a 0.5 0.5 0 0 1 0.708 0 L 8 10.293 l 5.646 -5.647 a 0.5 0.5 0 0 1 0.708 0.708 l -6 6 a 0.5 0.5 0 0 1 -0.708 0 l -6 -6 a 0.5 0.5 0 0 1 0 -0.708 Z"></path>
                    </svg>
                  </button>

                  {openFaq === 0 && (
                    <p className="pb-6 text-[rgb(3, 43, 65)]">
                      Begin your complimentary 7-day trial with a Summarist
                      annual membership. You are under no obligation to continue
                      your subscription, and you will only be billed when the
                      trial period expires. With Premium access, you can learn
                      at your own pace and as frequently as you desire, and you
                      may terminate your subscription prior to the conclusion of
                      the 7-day free trial.
                    </p>
                  )}
                </div>

                {/* Second Accordian Card */}
                <div className="mb-2 border-b border-solid border-[rgb(221,221,221)] overflow-hidden">
                  <button
                    type="button"
                    className="flex justify-between items-center cursor-pointer py-6 gap-2 text-left"
                    onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                    aria-expanded={openFaq === 1}
                  >
                    <span className="font-medium relative mb-0 text-[rgb(3,43,65)] transition-[0.3s] max-[768px]:text-[20px]">
                      Can I switch subscriptions from monthly to yearly, or
                      yearly to monthly?
                    </span>
                    {/* accordian icon */}
                    <svg
                      className={`w-6 h-6 min-w-6 transition-transform duration-300 ${
                        openFaq === 1 ? "rotate-180" : ""
                      }`}
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      height="1em"
                      width="1em"
                      xmlns="http:www.w3.org/2000/svg"
                    >
                      <path d="M 1.646 4.646 a 0.5 0.5 0 0 1 0.708 0 L 8 10.293 l 5.646 -5.647 a 0.5 0.5 0 0 1 0.708 0.708 l -6 6 a 0.5 0.5 0 0 1 -0.708 0 l -6 -6 a 0.5 0.5 0 0 1 0 -0.708 Z"></path>
                    </svg>
                  </button>

                  {openFaq === 1 && (
                    <p className="pb-6 text-[rgb(3, 43, 65)]">
                      While an annual plan is active, it is not feasible to
                      switch to a monthly plan. However, once the current month
                      ends, transitioning from a monthly plan to an annual plan
                      is an option.
                    </p>
                  )}
                </div>

                {/* Third Accordian Card */}
                <div className="mb-2 border-b border-solid border-[rgb(221,221,221)] overflow-hidden">
                  <button
                    type="button"
                    className="flex justify-between items-center cursor-pointer py-6 gap-2 text-left"
                    onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                    aria-expanded={openFaq === 2}
                  >
                    <div className="font-medium relative mb-0 text-[rgb(3,43,65)] transition-[0.3s] max-[768px]:text-[20px]">
                      What&apos;s included in the Premium plan?
                    </div>
                    {/* accordian icon */}
                    <svg
                      className={`w-6 h-6 min-w-6 transition-transform duration-300 ${
                        openFaq === 2 ? "rotate-180" : ""
                      }`}
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox=" 0 0 16 16"
                      aria-hidden="true"
                      height="1em"
                      width="1em"
                      xmlns="www.w3.org/2000/svg"
                    >
                      <path d="M 1.646 4.646 a 0.5 0.5 0 0 1 0.708 0 L 8 10.293 l 5.646 -5.647 a 0.5 0.5 0 0 1 0.708 0.708 l -6 6 a 0.5 0.5 0 0 1 -0.708 0 l -6 -6 a 0.5 0.5 0 0 1 0 -0.708 Z"></path>
                    </svg>
                  </button>

                  {openFaq === 2 && (
                    <p className="pb-6 text-[rgb(3,43,65)]">
                      Premium membership provides you with the ultimate
                      Summarist experience, including unrestricted entry to many
                      best-selling books high-quality audio, the ability to
                      download titles for offline reading, and the option to
                      send your reads to your Kindle.
                    </p>
                  )}
                </div>

                {/* Fourth Accordian Card */}
                <div className="mb-2 border-b border-solid border-[rgb(221,221,221)] overflow-hidden">
                  <button
                    type="button"
                    className="flex justify-between items-center cursor-pointer py-6 gap-2 text-left"
                    onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                    aria-expanded={openFaq === 3}
                  >
                    <div className="font-medium relative mb-0 text-[rgb(3,43,65)] transition-[0.3s] max-[768px]:text-[20px]">
                      Can I cancel during my trial or subscription?
                    </div>
                    {/* accordian icon */}
                    <svg
                      className={`w-6 h-6 min-w-6 transition-transform duration-300 ${
                        openFaq === 3 ? "rotate-180" : ""
                      }`}
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 1.646 4.646 a 0.5 0.5 0 0 1 0.708 0 L 8 10.293 l 5.646 -5.647 a 0.5 0.5 0 0 1 0.708 0.708 l -6 6 a 0.5 0.5 0 0 1 -0.708 0 l -6 -6 a 0.5 0.5 0 0 1 0 -0.708 Z"></path>
                    </svg>
                  </button>

                  {openFaq === 3 && (
                    <p className="pb-6 text-[rgb(3,43,65)]">
                      You will not be charged if you cancel your trial before
                      its conclusion. While you will not have complete access to
                      the entire Summarist library, you can still expand your
                      knowledge with one curated book per day.
                    </p>
                  )}
                </div>
                {/* collapse */}
                <div className="relative overflow-hidden transition-[height] duration-[350ms]">
                  <div className="min-h-[1px] pb-6 text-[rgb(57,69,71)] leading-[1.5] max-[768px]:text-[14px]">
                    You will not be charged if you cancel your trial before its
                    conclusion. While you will not have complete access to the
                    entire Summarist library, you can still expand your
                    knowledge with one curated book per day.
                  </div>
                </div>
              </div>
            </div>

            <footer>
              {/* container */}
              <div className="w-full py-10">
                {/* container */}
                <div className="w-full max-w-[1070px] mx-auto px-6 py-0">
                  {/* footer top wrpaper */}
                  <div className="relative flex justify-between text-[14px] my-8 mt-8 mb-16 max-[768px]:flex-col max-[768px]:gap-8">
                    {/* footer block */}
                    <div className="z-[1]">
                      {/* footer link title */}
                      <h3 className="font-semibold mb-4 text-[18px] text-[rgb(3,43,65)]">
                        Actions
                      </h3>
                      {/* footer link wrapper */}
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Summarist Magazine
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Cancel Subscription
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Help
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Contact Us
                        </a>
                      </div>
                    </div>
                    <div className="z-[1]">
                      {/* footer link title */}
                      <h3 className="font-semibold mb-4 text-[18px] text-[rgb(3,43,65)]">
                        Useful Links
                      </h3>
                      {/* footer link wrapper */}
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Pricing
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Summarist Business
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Gift Cards
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Authors & Publishers
                        </a>
                      </div>
                    </div>
                    <div className="z-[1]">
                      {/* footer link title */}
                      <h3 className="font-semibold mb-4 text-[18px] text-[rgb(3,43,65)]">
                        Company
                      </h3>
                      {/* footer link wrapper */}
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          About
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Careers
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Partners
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Code of Conduct
                        </a>
                      </div>
                    </div>
                    <div className="z-[1]">
                      {/* footer link title */}
                      <h3 className="font-semibold mb-4 text-[18px] text-[rgb(3,43,65)]">
                        Other
                      </h3>
                      {/* footer link wrapper */}
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Sitemap
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Legal Notices
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Terms of Service
                        </a>
                      </div>
                      <div className="mb-3 leading-none">
                        <a className="text-[rgb(57,69,71)] text-[14px] cursor-not-allowed no-underline">
                          Privacy Policies
                        </a>
                      </div>
                    </div>
                  </div>
                  {/* footer copyright wrapper */}
                  <div className="flex justify-center items-center">
                    {/* footer copyright */}
                    <p className="text-[rgb(3,43,65)] font-medium">
                      Copyright &copy; 2023 Summarist
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Sales;
