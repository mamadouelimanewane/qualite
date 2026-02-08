"use client";

import { AlertTriangle, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 text-center">
            <div className="relative">
                <div className="absolute inset-0 bg-red-100 rounded-full blur-xl animate-pulse"></div>
                <div className="relative bg-white p-6 rounded-full shadow-lg border-2 border-red-50">
                    <AlertTriangle size={64} className="text-red-500" />
                </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mt-6">Page Non Trouvée</h2>
            <p className="text-gray-500 max-w-sm">
                Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
            </p>
            <Link
                href="/"
                className="mt-6 flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium shadow-md hover:shadow-lg"
            >
                <Home size={18} />
                Retour au Tableau de Bord
            </Link>
        </div>
    );
}
