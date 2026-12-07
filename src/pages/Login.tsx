import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ShieldAlert, UserCheck, ArrowRight } from "lucide-react";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [operatorId, setOperatorId] = useState("OP-104");
  const [password, setPassword] = useState("admin1234");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!operatorId.trim() || !password.trim()) {
      setError("Operator ID and Passcode are required.");
      return;
    }
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#334155] bg-[#111827] p-6 sm:p-8 shadow-2xl">
        {/* Brand Header */}
        <div className="flex items-center gap-3 border-b border-[#334155] pb-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8]">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-wider text-[#F8FAFC]">
              FACTORY CONTROL
            </h1>
            <p className="text-[11px] uppercase tracking-widest text-[#94A3B8]">
              Traffic & Bay Interlock Console
            </p>
          </div>
        </div>

        {/* Status Banner */}
        <div className="mt-5 flex items-center justify-between rounded-lg border border-[#334155] bg-[#172033] px-3 py-2 text-xs">
          <span className="text-[#94A3B8]">SYSTEM INTERLOCK</span>
          <span className="flex items-center gap-1.5 font-mono font-semibold text-[#22C55E]">
            <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
            READY
          </span>
        </div>

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/15 px-3 py-2 text-xs text-[#EF4444]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
              Operator ID
            </label>
            <div className="relative">
              <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
              <input
                type="text"
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
                placeholder="e.g. OP-104"
                className="w-full rounded-lg border border-[#334155] bg-[#0B1120] pl-9 pr-3 py-2.5 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
              Access Passcode
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-lg border border-[#334155] bg-[#0B1120] pl-9 pr-3 py-2.5 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-bold text-[#0B1120] hover:bg-[#38BDF8]/90 transition-colors cursor-pointer"
          >
            <span>Authenticate & Open Console</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-5 border-t border-[#334155] pt-4 text-center text-[11px] text-[#94A3B8]">
          Demo Credentials: <span className="font-mono text-[#F8FAFC]">OP-104</span> /{" "}
          <span className="font-mono text-[#F8FAFC]">admin1234</span> · Static Operator Session
        </div>
      </div>
    </div>
  );
};

export default Login;
