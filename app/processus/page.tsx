"use client";

import { useState } from "react";
import { GitBranch, Box, Users, Settings, Workflow, Plus, ArrowRight, Eye, MoreHorizontal, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const processes = {
    management: [
        { id: "MP-01", title: "Politique & Stratégie", owner: "Direction Générale", status: "Actif", completion: 100 },
        { id: "MP-02", title: "Amélioration Continue", owner: "Resp. Qualité", status: "Actif", completion: 85 },
        { id: "MP-03", title: "Revue de Direction", owner: "Direction Générale", status: "Planifié", completion: 0 },
    ],
    realization: [
        { id: "PR-01", title: "Commercial & Offres", owner: "Resp. Commercial", status: "Actif", completion: 92 },
        { id: "PR-02", title: "Conception & Développement", owner: "Resp. Bureau d'Etudes", status: "Actif", completion: 78 },
        { id: "PR-03", title: "Achats & Approvisionnements", owner: "Resp. Achats", status: "Actif", completion: 88 },
        { id: "PR-04", title: "Production & Fabrication", owner: "Dir. Production", status: "Actif", completion: 95 },
        { id: "PR-05", title: "Livraison & Logistique", owner: "Resp. Logistique", status: "En Revue", completion: 60 },
    ],
    support: [
        { id: "PS-01", title: "Ressources Humaines", owner: "DRH", status: "Actif", completion: 90 },
        { id: "PS-02", title: "Infrastructures & Maintenance", owner: "Resp. Maintenance", status: "Actif", completion: 80 },
        { id: "PS-03", title: "Systèmes d'Information", owner: "DSI", status: "Actif", completion: 85 },
    ]
};

export default function ProcessPage() {
    const [selectedProcess, setSelectedProcess] = useState<string | null>(null);

    return (
        <div className="space-y-8 h-full">
            {/* Header */}
            <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Cartographie des Processus</h2>
                    <p className="text-gray-500 text-sm">Vue globale des interactions et du pilotage.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-md transition-colors">
                    <Plus size={16} /> Nouveau Processus
                </button>
            </div>

            {/* Interactive Map */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* Left Column: Input (Customer Req) */}
                <div className="hidden lg:flex flex-col justify-center items-center gap-4 border-r-2 border-dashed border-gray-200 pr-8">
                    <div className="w-32 h-32 bg-gray-100 rounded-full flex flex-col items-center justify-center text-center p-4 shadow-inner">
                        <Users className="text-gray-400 mb-2" size={24} />
                        <span className="text-xs font-bold text-gray-600 uppercase">Exigences Clients</span>
                    </div>
                    <ArrowRight className="text-gray-300" size={32} />
                </div>

                {/* Center: Process Map */}
                <div className="lg:col-span-2 space-y-8 relative">

                    {/* Management Processes (Top) */}
                    <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 relative group hover:shadow-lg transition-all duration-300">
                        <div className="absolute -top-3 left-6 px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase rounded-full shadow-sm">
                            Management
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                            {processes.management.map(proc => (
                                <ProcessCard key={proc.id} process={proc} onClick={() => setSelectedProcess(proc.id)} />
                            ))}
                        </div>
                    </div>

                    {/* Realization Processes (Middle - Arrow Shape) */}
                    <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100 relative group hover:shadow-lg transition-all duration-300">
                        <div className="absolute top-1/2 -translate-y-1/2 -left-3 rotate-90 px-3 py-1 bg-green-600 text-white text-xs font-bold uppercase rounded-full shadow-sm origin-center" style={{ writingMode: 'vertical-rl' }}>
                            Réalisation
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                            {processes.realization.map(proc => (
                                <ProcessCard key={proc.id} process={proc} onClick={() => setSelectedProcess(proc.id)} variant="green" />
                            ))}
                        </div>
                    </div>

                    {/* Support Processes (Bottom) */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 relative group hover:shadow-lg transition-all duration-300">
                        <div className="absolute -bottom-3 right-6 px-3 py-1 bg-gray-600 text-white text-xs font-bold uppercase rounded-full shadow-sm">
                            Support
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                            {processes.support.map(proc => (
                                <ProcessCard key={proc.id} process={proc} onClick={() => setSelectedProcess(proc.id)} variant="gray" />
                            ))}
                        </div>
                    </div>

                </div>

                {/* Right Column: Output (Customer Sat) */}
                <div className="hidden lg:flex flex-col justify-center items-center gap-4 border-l-2 border-dashed border-gray-200 pl-8">
                    <ArrowRight className="text-gray-300" size={32} />
                    <div className="w-32 h-32 bg-blue-50 rounded-full flex flex-col items-center justify-center text-center p-4 shadow-sm border border-blue-100">
                        <CheckCircle2 className="text-blue-500 mb-2" size={24} />
                        <span className="text-xs font-bold text-blue-700 uppercase">Satisfaction Clients</span>
                    </div>
                </div>

            </div>

            {/* Details Modal / Drawer (Mock) */}
            <AnimatePresence>
                {selectedProcess && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 p-6 border-l border-gray-200 overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900">{selectedProcess}</h3>
                            <button onClick={() => setSelectedProcess(null)} className="text-gray-400 hover:text-gray-600">Fermer</button>
                        </div>
                        <div className="space-y-4">
                            <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                                <Workflow size={48} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Description</h4>
                                <p className="text-sm text-gray-500 mt-1">
                                    Description détaillée du processus, ses entrées, ses sorties et ses indicateurs de performance associés.
                                </p>
                            </div>
                            {/* Mock KPIs */}
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">Indicateurs Clés</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm p-3 bg-gray-50 rounded-lg">
                                        <span>Taux de conformité</span>
                                        <span className="font-bold text-green-600">98%</span>
                                    </div>
                                    <div className="flex justify-between text-sm p-3 bg-gray-50 rounded-lg">
                                        <span>Délai moyen</span>
                                        <span className="font-bold text-blue-600">2.5j</span>
                                    </div>
                                </div>
                            </div>
                            {/* Mock Docs */}
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">Documents Associés</h4>
                                <div className="space-y-2">
                                    <button className="flex items-center gap-2 w-full text-left text-sm p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors">
                                        <FileText size={16} /> Procédure {selectedProcess} v2.pdf
                                    </button>
                                    <button className="flex items-center gap-2 w-full text-left text-sm p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors">
                                        <FileText size={16} /> Formulaire Enregistrement.docx
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ProcessCard({ process, onClick, variant = "blue" }: { process: any, onClick: () => void, variant?: "blue" | "green" | "gray" }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "p-4 rounded-xl shadow-sm border border-white/50 cursor-pointer transition-all bg-white hover:shadow-md",
                variant === "blue" && "hover:border-blue-300",
                variant === "green" && "hover:border-green-300",
                variant === "gray" && "hover:border-gray-300",
            )}
        >
            <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{process.id}</span>
                <MoreHorizontal size={16} className="text-gray-300" />
            </div>
            <h4 className="font-bold text-gray-800 text-sm mb-1 line-clamp-2">{process.title}</h4>
            <p className="text-xs text-gray-500 mb-3">{process.owner}</p>

            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div
                    className={cn(
                        "h-full rounded-full transition-all duration-300",
                        variant === "blue" && "bg-blue-500",
                        variant === "green" && "bg-green-500",
                        variant === "gray" && "bg-gray-500",
                        process.completion < 100 && "opacity-80"
                    )}
                    style={{ width: `${process.completion}%` }}
                />
            </div>
        </motion.div>
    );
}
