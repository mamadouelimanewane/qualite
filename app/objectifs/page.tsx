"use client";

import { Target, TrendingUp, Calendar, CheckCircle, ArrowRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const objectives = [
    {
        id: "OBJ-2024-001",
        title: "Réduire le taux de réclamations clients",
        category: "Qualité",
        target: "10%",
        current: "12%",
        deadline: "31 Déc 2024",
        status: "En Cours",
        progress: 60,
        owner: "Direction Qualité"
    },
    {
        id: "OBJ-2024-002",
        title: "Obtenir la certification ISO 45001",
        category: "HSE",
        target: "100%",
        current: "45%",
        deadline: "30 Juin 2024",
        status: "Retard",
        progress: 45,
        owner: "Responsable HSE"
    },
    {
        id: "OBJ-2024-003",
        title: "Améliorer la satisfaction collaborateurs",
        category: "RH",
        target: "85%",
        current: "78%",
        deadline: "31 Déc 2024",
        status: "Atteint",
        progress: 92,
        owner: "DRH"
    },
    {
        id: "OBJ-2024-004",
        title: "Optimiser les coûts de non-qualité",
        category: "Finance",
        target: "-15%",
        current: "-5%",
        deadline: "31 Déc 2024",
        status: "En Cours",
        progress: 30,
        owner: "Direction Financière"
    }
];

export default function ObjectivesPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center bg-indigo-600 rounded-xl p-6 text-white shadow-lg">
                <div>
                    <h2 className="text-2xl font-bold">Objectifs Stratégiques 2024</h2>
                    <p className="text-indigo-100 mt-1">Suivi de la politique et des objectifs qualité.</p>
                </div>
                <div className="hidden sm:block">
                    <div className="flex items-center gap-4">
                        <div className="text-center">
                            <div className="text-3xl font-bold">75%</div>
                            <div className="text-xs text-indigo-200">Global</div>
                        </div>
                        <div className="w-px h-10 bg-indigo-500"></div>
                        <div className="text-center">
                            <div className="text-3xl font-bold">4</div>
                            <div className="text-xs text-indigo-200">Actifs</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Objectives Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {objectives.map((obj) => (
                    <div key={obj.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase tracking-wider">
                                    {obj.category}
                                </span>
                                <h3 className="font-bold text-gray-900 text-lg mt-2 leading-tight group-hover:text-indigo-600 transition-colors">
                                    {obj.title}
                                </h3>
                            </div>
                            <div className={cn(
                                "p-2 rounded-full",
                                obj.status === "Atteint" ? "bg-green-50 text-green-600" :
                                    obj.status === "Retard" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                            )}>
                                <Target size={24} />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Cible : <span className="font-semibold text-gray-900">{obj.target}</span></span>
                                <span className="text-gray-500">Actuel : <span className={cn("font-semibold", obj.status === 'Retard' ? "text-red-600" : "text-gray-900")}>{obj.current}</span></span>
                            </div>

                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div
                                    className={cn("h-2 rounded-full transition-all duration-1000",
                                        obj.status === "Atteint" ? "bg-green-500" :
                                            obj.status === "Retard" ? "bg-red-500" : "bg-blue-500"
                                    )}
                                    style={{ width: `${obj.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="border-t border-gray-50 mt-6 pt-4 flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} />
                                {obj.deadline}
                            </div>
                            <button className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                                Gérer
                                <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>
                ))}

                {/* Add New Objective Card */}
                <button className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all gap-3 min-h-[200px]">
                    <div className="p-4 rounded-full bg-gray-50 group-hover:bg-indigo-100">
                        <Plus size={24} />
                    </div>
                    <span className="font-medium">Nouvel Objectif</span>
                </button>
            </div>
        </div>
    );
}
