"use client";

import { Search, Filter, Plus, Calendar, CheckSquare, ClipboardList, User, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { generateAuditReport } from "@/lib/pdf-generator";

const audits = [
    {
        id: "AUD-2024-Q1",
        title: "Audit Interne Qualité Q1",
        type: "Interne",
        standard: "ISO 9001:2015",
        auditor: "Cabinet Externe",
        date: "15 Jan 2024",
        status: "Clôturé",
        findings: { minor: 2, major: 0 }
    },
    {
        id: "AUD-2024-ENV",
        title: "Audit Environnemental Site A",
        type: "Interne",
        standard: "ISO 14001",
        auditor: "Équipe QHSE",
        date: "20 Mar 2024",
        status: "Planifié",
        findings: { minor: 0, major: 0 }
    },
    {
        id: "AUD-SUP-001",
        title: "Audit Fournisseur LogisticX",
        type: "Fournisseur",
        standard: "Cahier des charges",
        auditor: "Jean Dupont",
        date: "10 Avr 2024",
        status: "En Cours",
        findings: { minor: 5, major: 1 }
    },
    {
        id: "AUD-CERT-2024",
        title: "Audit de Certification",
        type: "Certification",
        standard: "ISO 9001 / 14001 / 45001",
        auditor: "BSI Group",
        date: "15 Mai 2024",
        status: "Brouillon",
        findings: { minor: 0, major: 0 }
    }
];

export default function AuditsPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Programme d'Audit</h2>
                    <p className="text-gray-500 text-sm">Gestion des audits internes, fournisseurs et de certification.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-md transition-colors">
                    <Plus size={16} />
                    Planifier un Audit
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Audit Cards instead of table for variety */}
                {audits.map((audit) => (
                    <div key={audit.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
                        {/* Header */}
                        <div className="p-5 border-b border-gray-100 flex justify-between items-start">
                            <div className="flex gap-2">
                                <div className="bg-blue-50 p-3 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                    <ClipboardList size={20} />
                                </div>
                                <button
                                    onClick={() => generateAuditReport(audit)}
                                    className="bg-gray-50 p-3 rounded-lg text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                                    title="Télécharger Rapport"
                                >
                                    <Download size={20} />
                                </button>
                            </div>
                            <span
                                className={cn(
                                    "px-2.5 py-1 rounded-full text-xs font-semibold border",
                                    audit.status === "Clôturé" && "bg-green-50 text-green-700 border-green-100",
                                    audit.status === "Planifié" && "bg-blue-50 text-blue-700 border-blue-100",
                                    audit.status === "En Cours" && "bg-orange-50 text-orange-700 border-orange-100",
                                    audit.status === "Brouillon" && "bg-gray-50 text-gray-600 border-gray-200"
                                )}
                            >
                                {audit.status}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="p-5 space-y-4">
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-blue-600 transition-colors">{audit.title}</h3>
                                <p className="text-sm text-gray-500 mt-1">{audit.standard}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Calendar size={14} className="text-gray-400" />
                                    <span>{audit.date}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <User size={14} className="text-gray-400" />
                                    <span>{audit.auditor}</span>
                                </div>
                            </div>

                            {/* Footer / Findings */}
                            <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-medium text-gray-500">
                                <span className="uppercase tracking-wider">{audit.type}</span>
                                {(audit.status === "Clôturé" || audit.status === "En Cours") && (
                                    <div className="flex gap-3">
                                        <span className="text-orange-600 flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                            {audit.findings.minor} Min
                                        </span>
                                        <span className="text-red-600 flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                            {audit.findings.major} Maj
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {/* "Add New" Card Skeleton */}
                <button className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all gap-3 min-h-[250px]">
                    <div className="p-4 rounded-full bg-gray-50 group-hover:bg-blue-100">
                        <Plus size={24} />
                    </div>
                    <span className="font-medium">Nouveau Programme</span>
                </button>
            </div>
        </div>
    );
}
