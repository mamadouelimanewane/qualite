"use client";

import { useState } from "react";
import { AlertOctagon, TrendingUp, ShieldAlert, Activity, Filter, Plus, FileText, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Risk Data
const risks = [
    { id: 1, title: "Rupture approvisionnement matière première", process: "Achats", probability: 4, impact: 5, criticality: 20, strategy: "Réduire", action: "Diversifier fournisseurs" },
    { id: 2, title: "Perte de données serveur", process: "Informatique", probability: 2, impact: 5, criticality: 10, strategy: "Transférer", action: "Backup Cloud temps réel" },
    { id: 3, title: "Accident travail atelier", process: "Production", probability: 3, impact: 4, criticality: 12, strategy: "Prévenir", action: "Formation Sécurité" },
    { id: 4, title: "Non-conformité produit final", process: "Qualité", probability: 3, impact: 3, criticality: 9, strategy: "Accepter", action: "Contrôle renforcé" },
    { id: 5, title: "Départ personnel clé", process: "RH", probability: 3, impact: 5, criticality: 15, strategy: "Réduire", action: "Plan de succession" },
];

export default function RiskPage() {
    const [selectedRisk, setSelectedRisk] = useState<number | null>(null);

    // Helper to place risks on matrix
    const getMatrixPosition = (p: number, i: number) => {
        // Grid is 5x5. Bottom-Left is 1,1.
        // CSS Grid: Row 1 is Top (Impact 5). Row 5 is Bottom (Impact 1).
        // Col 1 is Left (Prob 1). Col 5 is Right (Prob 5).
        const row = 6 - i; // Invert: Impact 5 -> Row 1
        const col = p;
        return { gridRow: row, gridColumn: col };
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <ShieldAlert className="text-orange-600" />
                        Cartographie des Risques
                    </h2>
                    <p className="text-sm text-gray-500">Approche par les risques (ISO 9001) & DUERP.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                        <FileText size={16} /> Générer DUERP
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 shadow-md transition-colors">
                        <Plus size={16} /> Nouveau Risque
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* RISK MATRIX (HEATMAP) */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center">
                    <h3 className="font-bold text-gray-800 mb-6 self-start flex items-center gap-2">
                        <Activity size={18} className="text-gray-400" /> Matrice de Criticité
                    </h3>

                    <div className="relative p-6">
                        {/* Y Axis Label */}
                        <div className="absolute -left-6 top-1/2 -rotate-90 text-xs font-bold text-gray-400 tracking-widest">GRAVITÉ / IMPACT</div>

                        {/* Matrix Grid */}
                        <div className="grid grid-cols-5 grid-rows-5 gap-1 w-[350px] h-[350px] sm:w-[500px] sm:h-[400px]">
                            {/* Cells Background Coloring */}
                            {Array.from({ length: 25 }).map((_, idx) => {
                                const row = Math.floor(idx / 5); // 0 to 4
                                const col = idx % 5; // 0 to 4
                                // Probability = col + 1
                                // Impact = 5 - row
                                const prob = col + 1;
                                const imp = 5 - row;
                                const score = prob * imp;

                                let color = "bg-green-100";
                                if (score >= 15) color = "bg-red-200";
                                else if (score >= 8) color = "bg-orange-100";
                                else if (score >= 4) color = "bg-yellow-50";

                                return (
                                    <div key={idx} className={cn("rounded-md transition-colors flex items-center justify-center border border-white/50 relative", color)}>
                                        <span className="text-[10px] text-black/10 absolute bottom-1 right-1 font-bold">{score}</span>
                                    </div>
                                );
                            })}

                            {/* Risk Points Overlay */}
                            {risks.map((risk) => (
                                <button
                                    key={risk.id}
                                    onClick={() => setSelectedRisk(risk.id)}
                                    style={getMatrixPosition(risk.probability, risk.impact) as any}
                                    className={cn(
                                        "z-10 w-8 h-8 rounded-full shadow-md border-2 border-white flex items-center justify-center font-bold text-xs transform hover:scale-125 transition-all mx-auto my-auto",
                                        risk.criticality >= 15 ? "bg-red-600 text-white" :
                                            risk.criticality >= 8 ? "bg-orange-500 text-white" : "bg-green-500 text-white",
                                        selectedRisk === risk.id && "ring-4 ring-blue-400"
                                    )}
                                    title={`${risk.title} (Crit: ${risk.criticality})`}
                                >
                                    {risk.id}
                                </button>
                            ))}
                        </div>

                        {/* X Axis Label */}
                        <div className="text-center mt-4 text-xs font-bold text-gray-400 tracking-widest">PROBABILITÉ</div>
                    </div>
                </div>

                {/* RISK LIST & DETAILS */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[500px]">
                        <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between">
                            <h3 className="font-semibold text-gray-700">Registre des Risques</h3>
                            <button className="text-gray-400 hover:text-gray-600"><Filter size={16} /></button>
                        </div>
                        <div className="overflow-y-auto flex-1 p-2 space-y-2">
                            {risks.map(risk => (
                                <div
                                    key={risk.id}
                                    onClick={() => setSelectedRisk(risk.id)}
                                    className={cn(
                                        "flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all",
                                        selectedRisk === risk.id ? "bg-blue-50 border-blue-200" : "bg-white border-gray-100 hover:border-blue-200"
                                    )}
                                >
                                    <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0",
                                        risk.criticality >= 15 ? "bg-red-500" : risk.criticality >= 8 ? "bg-orange-400" : "bg-green-500"
                                    )}>
                                        {risk.id}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900 text-sm line-clamp-1">{risk.title}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">Proc: {risk.process}</span>
                                            <span className="text-xs text-gray-400">Crit: {risk.criticality}</span>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-300" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
