"use client";

import { Scale, CheckCircle2, XCircle, AlertTriangle, Calendar, Search, Filter, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const requirements = [
    {
        id: "REQ-001",
        text: "Arrêté du 15 décembre 2023 relatif à la sécurité incendie",
        category: "Légal - Sécurité",
        deadline: "30 Juin 2024",
        status: "Conforme",
        risk: "Élevé",
        action: "N/A"
    },
    {
        id: "REQ-002",
        text: "RGPD - Consentement cookies site web",
        category: "Légal - Data",
        deadline: "15 Jan 2024",
        status: "Non Conforme",
        risk: "Moyen",
        action: "Mise à jour bandeau cookie"
    },
    {
        id: "REQ-003",
        text: "ISO 9001:2015 §9.3 - Revue de Direction",
        category: "Normatif - Qualité",
        deadline: "Annuel",
        status: "Conforme",
        risk: "Faible",
        action: "N/A"
    },
    {
        id: "REQ-004",
        text: "Code du Travail - Document Unique",
        category: "Légal - RH",
        deadline: "31 Mars 2024",
        status: "Partiel",
        risk: "Élevé",
        action: "Mise à jour DUERP"
    }
];

export default function CompliancePage() {
    return (
        <div className="space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Exigences Satisfaites</p>
                        <h3 className="text-3xl font-bold text-green-600 mt-2">85%</h3>
                    </div>
                    <div className="bg-green-50 p-3 rounded-full text-green-600">
                        <CheckCircle2 size={32} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Non-Conformités</p>
                        <h3 className="text-3xl font-bold text-red-600 mt-2">3</h3>
                    </div>
                    <div className="bg-red-50 p-3 rounded-full text-red-600">
                        <XCircle size={32} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Échéances Proches</p>
                        <h3 className="text-3xl font-bold text-orange-600 mt-2">5</h3>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-full text-orange-600">
                        <Calendar size={32} />
                    </div>
                </div>
            </div>

            {/* Main Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Scale className="text-blue-600" size={20} />
                        Veille Réglementaire & Normative
                    </h2>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium transition-colors">
                            <Filter size={16} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50/50 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Exigence / Texte</th>
                                <th className="px-6 py-4">Catégorie</th>
                                <th className="px-6 py-4">Échéance</th>
                                <th className="px-6 py-4">Risque</th>
                                <th className="px-6 py-4">Statut</th>
                                <th className="px-6 py-4">Action Requise</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {requirements.map((req) => (
                                <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 max-w-xs">
                                        <div className="font-medium text-gray-900 line-clamp-2">{req.text}</div>
                                        <div className="text-xs text-gray-500 mt-1">{req.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium">
                                            {req.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{req.deadline}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "font-semibold text-xs",
                                            req.risk === "Élevé" && "text-red-600",
                                            req.risk === "Moyen" && "text-orange-600",
                                            req.risk === "Faible" && "text-green-600",
                                        )}>
                                            {req.risk}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-2.5 py-1 rounded-full text-xs font-semibold border",
                                            req.status === "Conforme" && "bg-green-50 text-green-700 border-green-200",
                                            req.status === "Non Conforme" && "bg-red-50 text-red-700 border-red-200",
                                            req.status === "Partiel" && "bg-orange-50 text-orange-700 border-orange-200",
                                        )}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 italic">
                                        {req.status !== "Conforme" ? (
                                            <span className="flex items-center gap-1 text-blue-600">
                                                <AlertTriangle size={14} />
                                                {req.action}
                                            </span>
                                        ) : <span className="text-gray-400">Aucune</span>}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gray-400 hover:text-blue-600">
                                            <ExternalLink size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
