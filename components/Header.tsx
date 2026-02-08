"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    Bell,
    Search,
    User,
    Sun,
    Moon,
    Settings,
    Menu,
    LogOut,
    HelpCircle,
    ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Header() {
    const pathname = usePathname();
    const title = pathname.split("/").pop() || "Tableau de Bord";

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, text: "Audit Interne prévu demain", read: false },
        { id: 2, text: "Action #42 en retard", read: false },
    ]);

    // Close dropdowns on click outside
    useEffect(() => {
        const closeDropdowns = () => {
            setIsProfileOpen(false);
            setIsNotificationsOpen(false);
        };
        window.addEventListener('click', closeDropdowns);
        return () => window.removeEventListener('click', closeDropdowns);
    }, []);

    return (
        <header className="bg-white/95 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="flex items-center justify-between px-6 py-4">

                {/* Title Section */}
                <div className="flex items-center gap-4">
                    <button className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                        <Menu size={24} />
                    </button>
                    <div className="flex flex-col gap-0.5">
                        <motion.h1
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={title}
                            className="text-lg sm:text-xl font-bold text-gray-900 capitalize tracking-tight line-clamp-1"
                        >
                            {title.replace("-", " ")}
                        </motion.h1>
                        <p className="text-xs text-gray-500 font-medium hidden sm:flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            Gestion Qualité & Conformité
                        </p>
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-2 sm:gap-4">

                    {/* Animated Search Bar */}
                    <div className={cn("relative flex items-center transition-all duration-300", isSearchOpen ? "w-64" : "w-10")}>
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors z-10"
                        >
                            <Search size={20} />
                        </button>
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            className={cn(
                                "absolute left-0 h-10 bg-gray-50 border border-gray-200 rounded-full pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all duration-300",
                                isSearchOpen ? "w-full opacity-100" : "w-0 opacity-0 pointer-events-none"
                            )}
                        />
                    </div>

                    <div className="w-px h-6 bg-gray-200 hidden sm:block"></div>


                    {/* Notifications */}
                    <div className="relative group" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                            className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors relative"
                        >
                            <Bell size={20} />
                            {notifications.some(n => !n.read) && (
                                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                            )}
                        </button>

                        <AnimatePresence>
                            {isNotificationsOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                                >
                                    <div className="px-4 py-3 border-b border-gray-50 flex justify-between items-center">
                                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                                        <button className="text-xs text-blue-600 hover:text-blue-700">Tout marquer lu</button>
                                    </div>
                                    <div className="max-h-[300px] overflow-y-auto">
                                        {notifications.length > 0 ? (
                                            notifications.map(notif => (
                                                <div key={notif.id} className={cn("p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors relative", !notif.read && "bg-blue-50/30")}>
                                                    {!notif.read && <div className="absolute left-2 top-5 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>}
                                                    <p className="text-sm text-gray-800">{notif.text}</p>
                                                    <p className="text-xs text-gray-400 mt-1">Il y a 2h</p>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-8 text-center text-gray-400 text-sm">Aucune notification</div>
                                        )}
                                    </div>
                                    <div className="p-2 border-t border-gray-50 bg-gray-50">
                                        <button className="w-full text-center text-xs font-medium text-gray-600 hover:text-blue-600 py-1">
                                            Voir tout l'historique
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Language Selector */}
                    <div className="relative group hidden sm:block">
                        <button className="flex items-center gap-1 p-2 text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">
                            <span>FR</span>
                            <ChevronDown size={14} />
                        </button>
                        <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-100 hidden group-hover:block z-50 py-1">
                            <button className="w-full text-left px-4 py-2 text-sm text-blue-600 bg-blue-50 font-medium flex items-center justify-between">
                                Français <span>✓</span>
                            </button>
                            <button className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                                English
                            </button>
                            <button className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                                Español
                            </button>
                        </div>
                    </div>

                    {/* Language Selector */}


                    {/* Theme Toggle (Mock) */}
                    <button className="p-2.5 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-colors hidden sm:block">
                        <Sun size={20} />
                    </button>

                    {/* User Profile */}
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-3 p-1.5 pl-3 pr-2 rounded-full border border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all duration-200 group"
                        >
                            <div className="hidden sm:flex flex-col items-end mr-1">
                                <span className="text-sm font-semibold text-gray-700 leading-none group-hover:text-blue-600 transition-colors">Admin</span>
                                <span className="text-[10px] text-gray-400">Qualité</span>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md ring-2 ring-white">
                                <User size={16} />
                            </div>
                        </button>

                        {/* Profile Dropdown */}
                        <AnimatePresence>
                            {isProfileOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2"
                                >
                                    <div className="px-4 py-3 border-b border-gray-50">
                                        <p className="text-sm font-semibold text-gray-900">Jean Dupont</p>
                                        <p className="text-xs text-gray-500">jean.dupont@qualipro.com</p>
                                    </div>
                                    <div className="py-1">
                                        <Link href="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            <User size={16} /> Mon Profil
                                        </Link>
                                        <Link href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            <Settings size={16} /> Paramètres
                                        </Link>
                                        <Link href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            <HelpCircle size={16} /> Aide & Support
                                        </Link>
                                    </div>
                                    <div className="border-t border-gray-50 pt-1">
                                        <Link href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                            <LogOut size={16} /> Déconnexion
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </header>
    );
}
