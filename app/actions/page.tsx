"use client";

import {
    Search,
    Filter,
    Plus,
    MoreHorizontal,
    CheckCircle2,
    AlertTriangle,
    Clock,
    ArrowRight,
    User,
    Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateActionReport } from "@/lib/pdf-generator";

const actions = [
    {
        id: "ACT-2024-001",
        source: "Audit Interne",
        description: "Mise à jour des fiches de poste non conformes",
        type: "Corrective",
        priority: "Haute",
        status: "En Cours",
        assignee: "Sophie L.",
        dueDate: "2024-03-15",
        progress: 45
    },
    {
        id: "ACT-2024-002",
        source: "Réclamation Client",
        description: "Améliorer le processus d'emballage suite casse",
        type: "Corrective",
        priority: "Critique",
        status: "Retard",
        assignee: "Marc D.",
        dueDate: "2024-02-28",
        progress: 80
    },
    {
        id: "ACT-2024-003",
        source: "Revue de Direction",
        description: "Digitalisation des fiches de présence",
        type: "Amélioration",
        priority: "Moyenne",
        status: "Planifiée",
        assignee: "Jean P.",
        dueDate: "2024-04-10",
        progress: 0
    },
    {
        id: "ACT-2024-004",
        source: "Analyse Risques",
        description: "Formation sécurité incendie",
        type: "Préventive",
        priority: "Haute",
        status: "Terminée",
        assignee: "Marie C.",
        dueDate: "2024-01-20",
        progress: 100
    },
];

export default function ActionsPage() {
    return (
        <div className="space-y-6">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Total Actions</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">42</h3>
                    </div>
                    <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
                        <CheckCircle2 size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">En Retard</p>
                        <h3 className="text-2xl font-bold text-red-600 mt-1">3</h3>
                    </div>
                    <div className="bg-red-50 p-2.5 rounded-lg text-red-600">
                        <AlertTriangle size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">En Cours</p>
                        <h3 className="text-2xl font-bold text-orange-600 mt-1">15</h3>
                    </div>
                    <div className="bg-orange-50 p-2.5 rounded-lg text-orange-600">
                        <Clock size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Taux Clôture</p>
                        <h3 className="text-2xl font-bold text-green-600 mt-1">85%</h3>
                    </div>
                    <div className="bg-green-50 p-2.5 rounded-lg text-green-600">
                        <CheckCircle2 size={20} />
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative flex-1 w-full sm:max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher une action, un responsable..."
                        className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all"
                    />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                        <Filter size={16} />
                        Filtres
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-md transition-colors">
                        <Plus size={16} />
                        Nouvelle Action
                    </button>
                </div>
            </div>

            {/* Kanban/List Toggle could go here, for now List View */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50/50 text-xs uppercase text-gray-500 font-semibold tracking-wider border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">ID & Source</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Priorité</th>
                                <th className="px-6 py-4">Responsable</th>
                                <th className="px-6 py-4">Échéance</th>
                                <th className="px-6 py-4">Progression</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {actions.map((action) => (
                                <tr key={action.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-mono text-xs font-bold text-gray-900">{action.id}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{action.source}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900 line-clamp-1">{action.description}</div>
                                        <div className="text-xs text-blue-600 mt-0.5">{action.type}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={cn(
                                                "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
                                                action.priority === "Critique" && "bg-red-100 text-red-700",
                                                action.priority === "Haute" && "bg-orange-100 text-orange-700",
                                                action.priority === "Moyenne" && "bg-blue-100 text-blue-700",
                                            )}
                                        >
                                            {action.priority}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600 border border-gray-200">
                                                {action.assignee.charAt(0)}
                                            </div>
                                            <span className="text-gray-600">{action.assignee}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5 text-gray-600">
                                            <Clock size={14} className={cn(action.status === "Retard" ? "text-red-500" : "text-gray-400")} />
                                            <span className={cn(action.status === "Retard" && "text-red-600 font-medium")}>{action.dueDate}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 w-48">
                                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                            <span>{action.status}</span>
                                            <span>{action.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                            <div
                                                className={cn(
                                                    "h-full rounded-full transition-all duration-500",
                                                    action.status === "Terminée" ? "bg-green-500" : "bg-blue-500",
                                                    action.status === "Retard" && "bg-red-500"
                                                )}
                                                style={{ width: `${action.progress}%` }}
                                            ></div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right flex gap-1">
                                        <button
                                            onClick={() => generateActionReport(action)}
                                            className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
                                            title="PDF"
                                        >
                                            <Download size={16} /> {/* Should be imported */}
                                        </button>
                                        <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                                            <ArrowRight size={16} />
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
