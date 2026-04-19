"use client";

import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!inputs.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const data = await res.json();
      setResult(data.result || "No result returned.");
    } catch (e) {
      setResult("Error: " + String(e));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8 gap-8">
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-400 to-slate-600 bg-clip-text text-transparent mb-2">
            🦴 Bone Density (DEXA) Report Interpreter
          </h1>
          <p className="text-gray-400 text-lg">
            Input T-scores from femoral neck and lumbar spine, age, sex, and risk factors to receive fracture risk assessment and bisphosphonate initiation decision.
          </p>
        </div>

        <div className="bg-gray-800/50 border border-slate-500/20 rounded-2xl p-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
            DEXA / Patient Inputs
          </label>
          <textarea
            className="w-full bg-gray-900/80 border border-slate-500/30 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-slate-500/50"
            rows={10}
            placeholder={`Example:\nT-score femoral neck: -2.8 (left hip)\nT-score lumbar spine L1-L4: -3.1\nAge: 68 | Sex: F\nRisk factors: postmenopausal, smoker (10 pack-years), history of wrist fracture at 60\nMedications: long-term prednisone 5mg/day\nCalcium/Vit D: taking supplements\nPrior DEXA: 2 years ago, T-score -2.5 femoral neck\n\nPaste DEXA and patient data here...`}
            value={inputs}
            onChange={(e) => setInputs(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputs.trim()}
            className="bg-slate-600 hover:bg-slate-500 disabled:bg-slate-800 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors self-end"
          >
            {loading ? "Analyzing..." : "Generate DEXA Interpretation"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-slate-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4">DEXA Interpretation & Treatment Plan</h2>
            <div className="prose prose-invert prose-slate max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
