"use client";

import { useState } from "react";
import { AlertTriangle, Hammer, Search, Calendar, User, Activity, AlertCircle, FileText, CheckCircle2 } from "lucide-react";

// Mock NC items
const ncList = [
    { id: 1, source: "Audit Interne", description: "Absence procédure maintenance", risk: "Medium", cost: "500€", status: "Analysis" },
    { id: 2, source: "Réclamation Client", description: "Produit livrable défectueux", risk: "High", cost: "2500€", status: "Action Plan" },
];

export default function NonConformitesPage() {
    const [activeNC, setActiveNC] = useState<number | null>(null);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <AlertTriangle className="text-red-500" />
                        Non-Conformités & CAPA
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Déclaration, Analyse de Causes (Ishikawa) et Actions.</p>
                </div>
                <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-colors flex items-center gap-2">
                    <AlertCircle size={18} /> Déclarer NC
                </button>
            </div>

            {/* Kanban / Workflow View */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">

                {/* List of NCs */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-700">Liste des Anomalies</h3>
                        <span className="text-xs text-gray-400 bg-white px-2 py-1 rounded border">Total: {ncList.length}</span>
                    </div>
                    <div className="overflow-y-auto flex-1 p-2 space-y-2">
                        {ncList.map(nc => (
                            <div
                                key={nc.id}
                                onClick={() => setActiveNC(nc.id)}
                                className={`p-4 rounded-lg border cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all ${activeNC === nc.id ? "border-blue-500 bg-blue-50 shadow-sm" : "border-gray-100 bg-white"}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{nc.source}</span>
                                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold text-white ${nc.risk === 'High' ? 'bg-red-500' : 'bg-orange-400'}`}>
                                        {nc.risk} Risk
                                    </span>
                                </div>
                                <h4 className="font-semibold text-gray-800 text-sm mb-2">{nc.description}</h4>
                                <div className="flex justify-between items-center text-xs text-gray-400">
                                    <span className="flex items-center gap-1"><Activity size={12} /> Coût estimé: {nc.cost}</span>
                                    <span className="flex items-center gap-1"><CheckCircle2 size={12} /> {nc.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Root Cause Analysis Tool (Ishikawa) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col relative overflow-hidden">

                    {activeNC ? (
                        <>
                            <div className="p-4 border-b border-gray-100 bg-blue-50/50 flex justify-between items-center z-10">
                                <div className="flex items-center gap-2 text-blue-800">
                                    <Hammer size={18} />
                                    <h3 className="font-bold">Analyse Causes Racines (Ishikawa)</h3>
                                </div>
                                <button className="text-xs text-blue-600 hover:text-blue-800 underline">Générer Rapport PDF</button>
                            </div>

                            {/* Visual Ishikawa Diagram (CSS Drawing) */}
                            <div className="flex-1 overflow-y-auto p-8 relative flex items-center justify-center bg-dots-pattern">
                                {/* Main Arrow */}
                                <div className="absolute top-1/2 left-4 right-16 h-1 bg-gray-300 rounded-full"></div>
                                <div className="absolute top-1/2 right-12 w-0 h-0 border-t-[8px] border-t-transparent border-l-[16px] border-l-gray-300 border-b-[8px] border-b-transparent transform -translate-y-1/2"></div>

                                {/* Problem Box (Head) */}
                                <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-32 bg-red-50 border-2 border-red-200 p-3 rounded-lg text-center shadow-lg z-20">
                                    <p className="text-xs text-red-800 font-bold leading-tight">Problème: {ncList.find(n => n.id === activeNC)?.description}</p>
                                </div>

                                {/* Branches (5M) */}
                                {/* Top Left - Matière */}
                                <div className="absolute top-1/4 left-1/4 transform -translate-y-full flex flex-col items-center">
                                    <div className="w-24 bg-white border border-blue-200 text-blue-600 text-xs font-bold text-center px-2 py-1 rounded shadow-sm mb-2 z-20">Matière</div>
                                    <div className="w-[1px] h-16 bg-gray-300 rotate-[30deg] origin-bottom"></div>
                                </div>
                                {/* Top Middle - Méthode */}
                                <div className="absolute top-1/4 left-1/2 transform -translate-y-full flex flex-col items-center">
                                    <div className="w-24 bg-white border border-blue-200 text-blue-600 text-xs font-bold text-center px-2 py-1 rounded shadow-sm mb-2 z-20">Méthode</div>
                                    <div className="w-[1px] h-16 bg-gray-300 rotate-[30deg] origin-bottom"></div>
                                    {/* Input for cause */}
                                    <input type="text" placeholder="+ Cause" className="absolute top-20 text-[10px] bg-transparent border-b border-gray-300 outline-none w-20 text-center focus:border-blue-400 transition-colors" />
                                </div>
                                {/* Top Right - Main d'Oeuvre */}
                                <div className="absolute top-1/4 left-3/4 transform -translate-y-full flex flex-col items-center">
                                    <div className="w-24 bg-white border border-blue-200 text-blue-600 text-xs font-bold text-center px-2 py-1 rounded shadow-sm mb-2 z-20">Main d'Oeuvre</div>
                                    <div className="w-[1px] h-16 bg-gray-300 rotate-[30deg] origin-bottom"></div>
                                </div>

                                {/* Bottom Left - Matériel */}
                                <div className="absolute bottom-1/4 left-1/3 transform translate-y-full flex flex-col-reverse items-center">
                                    <div className="w-24 bg-white border border-blue-200 text-blue-600 text-xs font-bold text-center px-2 py-1 rounded shadow-sm mt-2 z-20">Matériel</div>
                                    <div className="w-[1px] h-16 bg-gray-300 -rotate-[30deg] origin-top"></div>
                                </div>
                                {/* Bottom Right - Milieu */}
                                <div className="absolute bottom-1/4 left-2/3 transform translate-y-full flex flex-col-reverse items-center">
                                    <div className="w-24 bg-white border border-blue-200 text-blue-600 text-xs font-bold text-center px-2 py-1 rounded shadow-sm mt-2 z-20">Milieu</div>
                                    <div className="w-[1px] h-16 bg-gray-300 -rotate-[30deg] origin-top"></div>
                                </div>

                            </div>

                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                            <img src="https://illustrations.popsy.co/gray/question-mark.svg" className="w-32 h-32 opacity-20 mb-4" alt="Select" />
                            <p className="font-medium">Sélectionnez une anomalie à gauche pour démarrer l'analyse de causes.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
