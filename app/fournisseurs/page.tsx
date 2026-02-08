"use client";

import { Search, Filter, Plus, Truck, Star, AlertTriangle, FileCheck, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { generateSupplierReport } from "@/lib/pdf-generator";

const suppliers = [
    {
        id: "SUP-001",
        name: "Acme Logistics",
        category: "Transport",
        contact: "Jean Valjean",
        email: "j.valjean@acme.com",
        status: "Agréé",
        rating: 4.5,
        lastAudit: "12 Dec 2023",
        certificates: ["ISO 9001", "OEA"]
    },
    {
        id: "SUP-002",
        name: "TechComponents SA",
        category: "Matières Premières",
        contact: "Sarah Connor",
        email: "s.connor@techcomp.com",
        status: "Agréé",
        rating: 4.8,
        lastAudit: "15 Jan 2024",
        certificates: ["ISO 9001", "ISO 14001"]
    },
    {
        id: "SUP-003",
        name: "Office Supplies Co.",
        category: "Fournitures",
        contact: "Michael Scott",
        email: "m.scott@dundermifflin.com",
        status: "À Évaluer",
        rating: 3.2,
        lastAudit: "N/A",
        certificates: []
    },
    {
        id: "SUP-004",
        name: "ChemSolutions",
        category: "Chimie",
        contact: "Walter White",
        email: "heisenberg@chemsol.com",
        status: "Restreint",
        rating: 2.5,
        lastAudit: "10 Nov 2023",
        certificates: ["ISO 14001"]
    },
];

export default function SuppliersPage() {
    return (
        <div className="space-y-6">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Total Fournisseurs</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">124</h3>
                    </div>
                    <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
                        <Truck size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Note Moyenne</p>
                        <h3 className="text-2xl font-bold text-yellow-600 mt-1">4.2/5</h3>
                    </div>
                    <div className="bg-yellow-50 p-2.5 rounded-lg text-yellow-600">
                        <Star size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Certif. Expirés</p>
                        <h3 className="text-2xl font-bold text-red-600 mt-1">2</h3>
                    </div>
                    <div className="bg-red-50 p-2.5 rounded-lg text-red-600">
                        <AlertTriangle size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Audits à Planifier</p>
                        <h3 className="text-2xl font-bold text-purple-600 mt-1">8</h3>
                    </div>
                    <div className="bg-purple-50 p-2.5 rounded-lg text-purple-600">
                        <FileCheck size={20} />
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative flex-1 w-full sm:max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher un fournisseur..."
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
                        Nouveau Fournisseur
                    </button>
                </div>
            </div>

            {/* Suppliers Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50/50 text-xs uppercase text-gray-500 font-semibold tracking-wider border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">Nom & Contact</th>
                                <th className="px-6 py-4">Catégorie</th>
                                <th className="px-6 py-4">Statut</th>
                                <th className="px-6 py-4 text-center">Note Qualité</th>
                                <th className="px-6 py-4">Certifications</th>
                                <th className="px-6 py-4">Dernier Audit</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {suppliers.map((sup) => (
                                <tr key={sup.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-gray-900">{sup.name}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{sup.contact}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                                            {sup.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-2 py-1 rounded-full text-xs font-semibold border",
                                            sup.status === "Agréé" && "bg-green-50 text-green-700 border-green-200",
                                            sup.status === "À Évaluer" && "bg-blue-50 text-blue-700 border-blue-200",
                                            sup.status === "Restreint" && "bg-red-50 text-red-700 border-red-200",
                                        )}>
                                            {sup.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center gap-1 font-medium text-gray-700">
                                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                            {sup.rating}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1">
                                            {sup.certificates.length > 0 ? sup.certificates.map(cert => (
                                                <span key={cert} className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded border border-blue-100">
                                                    {cert}
                                                </span>
                                            )) : <span className="text-xs text-gray-400">-</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 text-xs">
                                        {sup.lastAudit}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => generateSupplierReport(sup)}
                                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                                            title="Télécharger Fiche PDF"
                                        >
                                            <Download size={16} />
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
