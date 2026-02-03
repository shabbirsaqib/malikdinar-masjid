"use client";

import { useState, useMemo } from "react";

function getRandomCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  return { question: `${a} + ${b}`, answer: String(a + b) };
}

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);
  const captcha = useMemo(() => getRandomCaptcha(), [captchaKey]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!email.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your email.");
      return;
    }
    if (captchaInput.trim() !== captcha.answer) {
      setStatus("error");
      setErrorMsg("Incorrect CAPTCHA. Please try again.");
      setCaptchaInput("");
      setCaptchaKey((k) => k + 1);
      return;
    }
    setStatus("success");
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setCaptchaInput("");
    setCaptchaKey((k) => k + 1);
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full min-h-0 flex-col rounded-lg bg-white p-4 shadow-sm sm:p-5">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Inquiry</h3>
      <div className="mt-3 flex flex-1 flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <textarea
          name="message"
          placeholder="Message *"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="min-h-[100px] resize-y rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-600">Answer: {captcha.question} =</span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="?"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value.replace(/\D/g, ""))}
            className="w-16 rounded border border-gray-300 px-2 py-1.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            maxLength={2}
            aria-label="Answer"
          />
        </div>
        {status === "error" && <p className="text-sm text-red-600">{errorMsg}</p>}
        {status === "success" && (
          <p className="text-sm text-green-600">Thank you. We will get back to you soon.</p>
        )}
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
        >
          Send
        </button>
      </div>
    </form>
  );
}
