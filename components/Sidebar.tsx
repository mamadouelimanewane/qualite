"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
    PieChart,
    FileText,
    CheckSquare,
    ClipboardList,
    AlertTriangle,
    BarChart2,
    Users,
    Briefcase,
    Truck,
    ShieldCheck,
    Target,
    Settings,
    ChevronLeft,
    Calendar,
    GitBranch,
    AlertCircle,
    Scale
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
    { name: "Tableau de Bord", href: "/", icon: PieChart },
    { name: "Documentation", href: "/documentation", icon: FileText },
    { name: "Plans d'Action", href: "/actions", icon: CheckSquare },
    { name: "Audits", href: "/audits", icon: ClipboardList },
    { name: "Risques & Opportunités", href: "/risques", icon: AlertTriangle },
    { name: "Indicateurs (KPI)", href: "/indicateurs", icon: BarChart2 },
    { name: "Réunions", href: "/reunions", icon: Users },
    { name: "Res. Humaines", href: "/rh", icon: Briefcase },
    { name: "Fournisseurs", href: "/fournisseurs", icon: Truck },
    { name: "Conformité", href: "/conformite", icon: ShieldCheck },
    { name: "Non-Conformités", href: "/non-conformites", icon: AlertCircle },
    { name: "Métrologie", href: "/metrologie", icon: Scale },
    { name: "Objectifs", href: "/objectifs", icon: Target },
    { name: "Planning", href: "/planning", icon: Calendar },
    { name: "Processus (BPM)", href: "/processus", icon: GitBranch },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <motion.div
            initial={{ width: 280 }}
            animate={{ width: isCollapsed ? 80 : 280 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-[#1e293b] text-white h-screen flex flex-col relative border-r border-slate-700 shadow-xl z-50 flex-shrink-0"
        >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-700/50 bg-[#0f172a]">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                        <span className="font-bold text-lg">Q</span>
                    </div>
                    <motion.span
                        animate={{ opacity: isCollapsed ? 0 : 1, width: isCollapsed ? 0 : "auto" }}
                        className="font-bold text-xl tracking-tight text-blue-50 whitespace-nowrap overflow-hidden"
                    >
                        QUALIPRO
                    </motion.span>
                </div>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1 rounded-full hover:bg-slate-700 transition-colors absolute -right-3 top-6 bg-[#1e293b] border border-slate-600 shadow-md text-slate-300 z-50"
                >
                    <ChevronLeft
                        size={14}
                        className={cn("transition-transform duration-300", isCollapsed && "rotate-180")}
                    />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                                    : "text-slate-400 hover:bg-[#334155] hover:text-white"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-pill"
                                    className="absolute left-0 w-1 h-6 bg-white rounded-r-full"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.2 }}
                                />
                            )}
                            <item.icon
                                size={20}
                                className={cn(
                                    "flex-shrink-0 transition-colors",
                                    isActive ? "text-white" : "text-slate-400 group-hover:text-blue-400"
                                )}
                            />
                            <motion.span
                                animate={{ opacity: isCollapsed ? 0 : 1, width: isCollapsed ? 0 : "auto" }}
                                className="whitespace-nowrap overflow-hidden font-medium text-sm"
                            >
                                {item.name}
                            </motion.span>

                            {!isCollapsed && isActive && (
                                <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / Settings */}
            <div className="border-t border-slate-700/50 p-3 bg-[#0f172a]">
                <Link
                    href="/settings"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-[#334155] hover:text-white transition-all"
                >
                    <Settings size={20} className="flex-shrink-0" />
                    <motion.span
                        animate={{ opacity: isCollapsed ? 0 : 1, width: isCollapsed ? 0 : "auto" }}
                        className="whitespace-nowrap overflow-hidden font-medium text-sm"
                    >
                        Paramètres
                    </motion.span>
                </Link>
            </div>
        </motion.div>
    );
}
