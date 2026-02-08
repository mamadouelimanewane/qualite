"use client";

import { useState } from "react";
import {
    FileText, Search, Filter, MoreHorizontal, Download, Eye,
    Clock, CheckCircle2, AlertCircle, History, Shield, UploadCloud
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data with "FolderIt" features (Version, Status, Expiry)
const documents = [
    { id: 1, title: "Procédure Maîtrise Documentaire", code: "PRO-001", version: "2.1", status: "approved", type: "pdf", date: "2024-01-15", expires: "2025-01-15", author: "J. Dupont" },
    { id: 2, title: "Politique Qualité", code: "POL-001", version: "1.0", status: "review", type: "pdf", date: "2024-02-01", expires: null, author: "Direction" },
    { id: 3, title: "Enregistrement Non-Conformité", code: "ENR-005", version: "3.0", status: "draft", type: "docx", date: "2024-02-08", expires: null, author: "QSE" },
    { id: 4, title: "Certificat ISO 9001", code: "CERT-001", version: "1.0", status: "approved", type: "pdf", date: "2023-06-15", expires: "2026-06-15", author: "Ext" },
];

export default function DocumentationPage() {
    const [view, setView] = useState<"list" | "grid">("list");

    return (
        <div className="space-y-6">
            {/* Header with FolderIt-style Search & Upload */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Gestion Documentaire (GED)</h2>
                    <p className="text-sm text-gray-500">Documents, Versions & Approbations.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Contenu, métadonnées..."
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none w-64"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-colors">
                        <UploadCloud size={18} /> Importer
                    </button>
                </div>
            </div>

            {/* Stats / Reminders */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-center gap-3">
                    <div className="bg-white p-2 rounded-full text-orange-600 shadow-sm"><Clock size={20} /></div>
                    <div>
                        <div className="text-2xl font-bold text-orange-700">3</div>
                        <div className="text-xs text-orange-600 font-medium">À Réviser (Workflow)</div>
                    </div>
                </div>
                <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-center gap-3">
                    <div className="bg-white p-2 rounded-full text-red-600 shadow-sm"><AlertCircle size={20} /></div>
                    <div>
                        <div className="text-2xl font-bold text-red-700">1</div>
                        <div className="text-xs text-red-600 font-medium">Expire Bientôt</div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4">Titre / Code</th>
                            <th className="px-6 py-4">Version</th>
                            <th className="px-6 py-4">Statut</th>
                            <th className="px-6 py-4">Auteur</th>
                            <th className="px-6 py-4">Date / Expiration</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {documents.map((doc) => (
                            <tr key={doc.id} className="hover:bg-blue-50/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-gray-100 p-2 rounded-lg text-gray-500">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900">{doc.title}</div>
                                            <div className="text-xs text-gray-400">{doc.code} • {doc.type.toUpperCase()}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-mono font-bold flex items-center w-fit gap-1">
                                        <History size={12} /> v{doc.version}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={doc.status} />
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {doc.author}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-gray-900">{new Date(doc.date).toLocaleDateString()}</div>
                                    {doc.expires && (
                                        <div className="text-xs text-orange-600 flex items-center gap-1 mt-0.5">
                                            <Clock size={10} /> Exp: {new Date(doc.expires).toLocaleDateString()}
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button title="Aperçu" className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><Eye size={16} /></button>
                                        <button title="Télécharger" className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><Download size={16} /></button>
                                        <button title="Options" className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><MoreHorizontal size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    if (status === "approved") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                <CheckCircle2 size={12} /> Approuvé
            </span>
        );
    }
    if (status === "review") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 border border-orange-100">
                <Shield size={12} /> En Revue
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
            <History size={12} /> Brouillon
        </span>
    );
}
