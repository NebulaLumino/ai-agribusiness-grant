"use client";
import { useState } from "react";

const ACCENT = "pink";

export default function AgribusinessGrantPage() {
  const [farmType, setFarmType] = useState("Mixed Crop & Livestock");
  const [projectType, setProjectType] = useState("Sustainable Practices");
  const [fundingSource, setFundingSource] = useState("USDA Grants");
  const [budgetRange, setBudgetRange] = useState("$$$ ($50K-$250K)");
  const [environmentalPractices, setEnvironmentalPractices] = useState("");
  const [communityImpact, setCommunityImpact] = useState("");
  const [applicantExperience, setApplicantExperience] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ farmType, projectType, fundingSource, budgetRange, environmentalPractices, communityImpact, applicantExperience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  const btnClass = loading
    ? `px-8 py-3 rounded-lg font-semibold text-white bg-${ACCENT}-700 cursor-not-allowed`
    : `px-8 py-3 rounded-lg font-semibold text-white bg-${ACCENT}-600 hover:bg-${ACCENT}-500 transition-all`;

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${ACCENT}-400 to-${ACCENT}-600 bg-clip-text text-transparent`}>AI Agribusiness Grant Proposal</h1>
        <p className="text-gray-400 text-sm">Generate grant proposals for agricultural and food business funding</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Grant Proposal Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Farm/Business Type *</label>
            <select value={farmType} onChange={e => setFarmType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200">
              <option>Mixed Crop & Livestock</option><option>Specialty Crop Farm</option><option>Organic Farm</option><option>Livestock/Ranch</option><option>Dairy Farm</option><option>Aquaculture</option><option>Urban Farm</option><option>Food Processing Business</option><option>Agricultural Cooperative</option><option>Farm-to-Table Restaurant</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Project Type</label>
            <select value={projectType} onChange={e => setProjectType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200">
              <option>Sustainable Practices</option><option>Infrastructure Improvement</option><option>Technology Adoption</option><option>Market Expansion</option><option>Value-Added Processing</option><option>Conservation/Wildlife Habitat</option><option>Research & Development</option><option>Community Food Security</option><option>Young/Beginning Farmer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Funding Source</label>
            <select value={fundingSource} onChange={e => setFundingSource(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200">
              <option>USDA Grants</option><option>SARE (Sustainable Agriculture)</option><option>FSA Loans</option><option>State Agricultural Programs</option><option>Private Foundation Grants</option><option>Environmental Quality Incentives (EQIP)</option><option>Value-Added Producer Grant</option><option>Rural Development Grants</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Budget Range</label>
            <select value={budgetRange} onChange={e => setBudgetRange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200">
              <option>$ (Under $10K)</option><option>$$ ($10K-$50K)</option><option>$$$ ($50K-$250K)</option><option>$$$$ ($250K-$1M)</option><option>$$$$$ ($1M+)</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-300">Environmental Practices</label>
            <textarea value={environmentalPractices} onChange={e => setEnvironmentalPractices(e.target.value)} placeholder="Describe current environmental stewardship practices, e.g., crop rotation, water conservation, integrated pest management, soil health practices" rows={2} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-300">Community Impact</label>
            <textarea value={communityImpact} onChange={e => setCommunityImpact(e.target.value)} placeholder="Describe how the project will benefit the local community, economy, and food system" rows={2} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-300">Applicant Experience & Qualifications</label>
            <textarea value={applicantExperience} onChange={e => setApplicantExperience(e.target.value)} placeholder="Brief description of farming/business experience, relevant certifications, and prior grant history" rows={2} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-pink-500 text-gray-200" />
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={btnClass}>
          {loading ? "Generating..." : "Generate Grant Proposal"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Agribusiness Grant Proposal</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
