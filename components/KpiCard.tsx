"use client";

import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
    title: string;
    value: string;
    change?: string;
    trend: "up" | "down" | "neutral" | string;
    trendUp?: boolean;
    icon?: any;
    color?: "blue" | "green" | "purple" | "orange" | "red";
}

export function KpiCard({ title, value, trend, trendUp, icon: Icon, color = "blue" }: KpiCardProps) {

    const colorMap: Record<string, string> = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-green-50 text-green-600",
        purple: "bg-purple-50 text-purple-600",
        orange: "bg-orange-50 text-orange-600",
        red: "bg-red-50 text-red-600",
    };

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100/50 hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-gray-500 font-medium mb-1 tracking-wide uppercase text-[10px]">{title}</p>
                    <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
                </div>
                {Icon && (
                    <div className={cn("p-2.5 rounded-lg transition-transform group-hover:scale-110", colorMap[color] || colorMap.blue)}>
                        <Icon size={22} strokeWidth={2} />
                    </div>
                )}
            </div>
            <div className="flex items-center gap-2 text-sm">
                <span
                    className={cn(
                        "flex items-center font-semibold px-2.5 py-0.5 rounded-full text-xs transition-colors",
                        trendUp === true && "text-emerald-700 bg-emerald-50 border border-emerald-100",
                        trendUp === false && "text-rose-700 bg-rose-50 border border-rose-100",
                        trendUp === undefined && "text-slate-700 bg-slate-50 border border-slate-100",
                    )}
                >
                    {trendUp === true && <ArrowUp size={12} className="mr-1" strokeWidth={3} />}
                    {trendUp === false && <ArrowDown size={12} className="mr-1" strokeWidth={3} />}
                    {trendUp === undefined && <Minus size={12} className="mr-1" strokeWidth={3} />}
                    {trend}
                </span>
                <span className="text-gray-400 text-xs font-medium">vs période préc.</span>
            </div>
        </div>
    );
}
