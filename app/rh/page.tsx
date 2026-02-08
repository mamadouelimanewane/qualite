"use client";

import { Users, GraduationCap, Award, Calendar, Search, Filter, Plus, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const employees = [
    { id: "EMP-001", name: "Alice Martin", role: "Responsable Qualité", dept: "QHSE", trainings: 12, status: "Actif" },
    { id: "EMP-002", name: "Jean Dupont", role: "Opérateur Presse", dept: "Production", trainings: 8, status: "Actif" },
    { id: "EMP-003", name: "Marc Durand", role: "Technicien Maintenance", dept: "Maintenance", trainings: 15, status: "Actif" },
    { id: "EMP-004", name: "Sophie Lecomte", role: "Assistante RH", dept: "RH", trainings: 5, status: "En Congés" },
];

const trainings = [
    { id: "TRN-2024-001", title: "Sensibilisation ISO 9001:2015", date: "10 Fev 2024", duration: "1 Jour", participants: 15, status: "Planifiée" },
    { id: "TRN-2024-002", title: "Habilitation Électrique B1V", date: "05 Mar 2024", duration: "2 Jours", participants: 4, status: "En Cours" },
    { id: "TRN-2024-003", title: "Gestes et Postures", date: "12 Jan 2024", duration: "0.5 Jour", participants: 20, status: "Réalisée" },
];

export default function HumanResourcesPage() {
    return (
        <div className="space-y-8">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Effectif Total</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">48</h3>
                    </div>
                    <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
                        <Users size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Formations (YTD)</p>
                        <h3 className="text-2xl font-bold text-green-600 mt-1">24</h3>
                    </div>
                    <div className="bg-green-50 p-2.5 rounded-lg text-green-600">
                        <GraduationCap size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Certif. à Renouveler</p>
                        <h3 className="text-2xl font-bold text-orange-600 mt-1">5</h3>
                    </div>
                    <div className="bg-orange-50 p-2.5 rounded-lg text-orange-600">
                        <Award size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Plan Formation</p>
                        <h3 className="text-2xl font-bold text-purple-600 mt-1">65%</h3>
                    </div>
                    <div className="bg-purple-50 p-2.5 rounded-lg text-purple-600">
                        <Calendar size={20} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Employee List */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-900">Personnel & Compétences</h3>
                        <button className="text-sm text-blue-600 hover:underline">Voir Tout</button>
                    </div>
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50/50 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Nom</th>
                                <th className="px-6 py-4">Poste</th>
                                <th className="px-6 py-4 text-center">Formations</th>
                                <th className="px-6 py-4">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {employees.map((emp) => (
                                <tr key={emp.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                                            {emp.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span className="font-medium text-gray-900">{emp.name}</span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        <div>{emp.role}</div>
                                        <div className="text-xs text-gray-400">{emp.dept}</div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="bg-gray-100 text-gray-700 py-1 px-2 rounded text-xs font-semibold">{emp.trainings}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-2 py-1 rounded-full text-xs font-medium",
                                            emp.status === "Actif" ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                                        )}>
                                            {emp.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Training Sessions */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-900">Sessions de Formation</h3>
                        <button className="p-1 hover:bg-gray-100 rounded text-gray-500"><Plus size={16} /></button>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {trainings.map((trn) => (
                            <div key={trn.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">{trn.title}</h4>
                                    <span className={cn(
                                        "px-1.5 py-0.5 rounded text-[10px] font-bold uppercase",
                                        trn.status === "Planifiée" && "bg-blue-50 text-blue-600",
                                        trn.status === "En Cours" && "bg-orange-50 text-orange-600",
                                        trn.status === "Réalisée" && "bg-green-50 text-green-600",
                                    )}>
                                        {trn.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={12} />
                                        {trn.date}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Users size={12} />
                                        {trn.participants} part.
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
                        <button className="text-sm text-blue-600 font-medium hover:underline">Voir le calendrier</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
