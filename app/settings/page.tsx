"use client";

import { User, Bell, Shield, Globe, Lock, Mail } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Paramètres Généraux</h2>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Settings */}
                <div className="w-full lg:w-64 space-y-1">
                    <button className="w-full text-left px-4 py-2.5 rounded-lg bg-blue-50 text-blue-700 font-medium flex items-center gap-3">
                        <User size={18} />
                        <span>Profil</span>
                    </button>
                    <button className="w-full text-left px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                        <Bell size={18} />
                        <span>Notifications</span>
                    </button>
                    <button className="w-full text-left px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                        <Shield size={18} />
                        <span>Sécurité & Accès</span>
                    </button>
                    <button className="w-full text-left px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                        <Globe size={18} />
                        <span>Langue & Région</span>
                    </button>
                </div>

                {/* Content Settings */}
                <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations Personnelles</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Nom Complet</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                        <input
                                            type="text"
                                            defaultValue="Admin User"
                                            className="pl-10 w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Email Professionnel</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                        <input
                                            type="email"
                                            defaultValue="admin@company.com"
                                            className="pl-10 w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mot de Passe</h3>
                            <div className="space-y-4 max-w-md">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Ancien Mot de Passe</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                        <input type="password" placeholder="••••••••" className="pl-10 w-full p-2 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Nouveau Mot de Passe</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                        <input type="password" placeholder="••••••••" className="pl-10 w-full p-2 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
                                    </div>
                                </div>
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-md">
                                    Mettre à jour
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
