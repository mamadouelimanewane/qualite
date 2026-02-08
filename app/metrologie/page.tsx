"use client";

import { useState } from "react";
import { Scale, RotateCcw, Search, CheckCircle, AlertTriangle, XCircle, MoreVertical, Plus } from "lucide-react";

const instruments = [
    { id: "INST-001", name: "Pied à coulisse Digital", brand: "Mitutoyo", sn: "SN123456", status: "Conforme", lastCalib: "2023-12-15", nextCalib: "2024-12-15", location: "Atelier A" },
    { id: "INST-002", name: "Balance de Précision", brand: "Mettler Toledo", sn: "MT987654", status: "Retard", lastCalib: "2023-01-10", nextCalib: "2024-01-10", location: "Laboratoire" },
    { id: "INST-003", name: "Thermomètre Infrarouge", brand: "Fluke", sn: "F567890", status: "Hors Service", lastCalib: "2023-06-20", nextCalib: "2024-06-20", location: "Maintenance" },
];

export default function MetrologiePage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Scale className="text-blue-600" />
                        Parc Instruments
                    </h2>
                    <p className="text-sm text-gray-500">Gestion de la Métrologie & Étalonnages.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-colors">
                    <Plus size={16} /> Nouvel Instrument
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-l-4 border-green-500 flex justify-between items-center">
                    <div>
                        <p className="text-gray-500 text-xs uppercase font-bold">Conformes</p>
                        <h3 className="text-2xl font-bold text-gray-900">42</h3>
                    </div>
                    <CheckCircle className="text-green-500 opacity-20" size={40} />
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-l-4 border-orange-500 flex justify-between items-center">
                    <div>
                        <p className="text-gray-500 text-xs uppercase font-bold">À Étalonner (Mois)</p>
                        <h3 className="text-2xl font-bold text-gray-900">5</h3>
                    </div>
                    <RotateCcw className="text-orange-500 opacity-20" size={40} />
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-l-4 border-red-500 flex justify-between items-center">
                    <div>
                        <p className="text-gray-500 text-xs uppercase font-bold">Hors Service / Retard</p>
                        <h3 className="text-2xl font-bold text-gray-900">2</h3>
                    </div>
                    <AlertTriangle className="text-red-500 opacity-20" size={40} />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input
                            type="text"
                            placeholder="Rechercher instrument..."
                            className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none w-64 text-sm"
                        />
                    </div>
                    <button className="text-gray-400 hover:text-gray-600"><Filter size={16} /></button>
                </div>

                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200 uppercase text-xs tracking-wider">
                        <tr>
                            <th className="px-6 py-3">ID / Nom</th>
                            <th className="px-6 py-3">Marque / SN</th>
                            <th className="px-6 py-3">Localisation</th>
                            <th className="px-6 py-3">Statut</th>
                            <th className="px-6 py-3">Dernier Étal.</th>
                            <th className="px-6 py-3">Prochain Étal.</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {instruments.map((inst) => (
                            <tr key={inst.id} className="hover:bg-blue-50/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-gray-900">{inst.name}</div>
                                    <div className="text-xs text-blue-600 font-mono">{inst.id}</div>
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    <div>{inst.brand}</div>
                                    <div className="text-xs text-gray-400">SN: {inst.sn}</div>
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">{inst.location}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${inst.status === "Conforme" ? "bg-green-50 text-green-700 border-green-200" :
                                            inst.status === "Retard" ? "bg-orange-50 text-orange-700 border-orange-200" :
                                                "bg-red-50 text-red-700 border-red-200"
                                        }`}>
                                        {inst.status === "Conforme" ? <CheckCircle className="w-3 h-3" /> :
                                            inst.status === "Retard" ? <RotateCcw className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                                        {inst.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-500">{inst.lastCalib}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{inst.nextCalib}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-gray-600 p-1"><MoreVertical size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
