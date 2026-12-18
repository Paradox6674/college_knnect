import { useState } from "react";

export const Card = ({ title, children }) => (
  <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <h2 className="mb-2 font-semibold text-slate-800">{title}</h2>
    {children}
  </section>
);

export const Row = ({ title, sub, end }) => (
  <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-0">
    <div>
      {title}
      <p className="text-xs text-slate-500">{sub}</p>
    </div>
    <span className="text-right font-semibold">{end}</span>
  </div>
);

export const Input = (props) => (
  <input
    {...props}
    className="my-1 mb-3 block w-full rounded-lg border border-slate-300 bg-white p-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
  />
);

export const PasswordInput = (props) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        {...props}
        type={show ? "text" : "password"}
        className="my-1 mb-3 block w-full rounded-lg border border-slate-300 bg-white p-2.5 pr-12 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        title={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-[15px] text-lg leading-none"
      >
        {show ? "🙈" : "👁️"}
      </button>
    </div>
  );
};

const kinds = {
  primary: "bg-blue-700 text-white hover:bg-blue-800",
  danger: "bg-red-50 text-red-700 hover:bg-red-100",
  ghost: "bg-slate-100 text-slate-700 hover:bg-slate-200",
};
export const Button = ({ kind = "primary", className = "", ...p }) => (
  <button
    {...p}
    className={`mt-2 rounded-lg px-4 py-2 font-medium transition ${kinds[kind]} ${className}`}
  />
);

export const Badge = ({ children }) => {
  const c =
    String(children)[0] === "A"
      ? "bg-emerald-100 text-emerald-700"
      : String(children)[0] === "B"
        ? "bg-blue-100 text-blue-700"
        : "bg-amber-100 text-amber-700";
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${c}`}>
      {children}
    </span>
  );
};
