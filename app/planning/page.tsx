"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter, Plus, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const events = [
    { id: 1, title: "Audit Interne ISO 9001", date: "2024-02-15", type: "audit", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { id: 2, title: "Revue de Direction", date: "2024-02-20", type: "meeting", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { id: 3, title: "Renouvellement Certificat Fournisseur", date: "2024-02-10", type: "deadline", color: "bg-orange-100 text-orange-700 border-orange-200" },
    { id: 4, title: "Formation Sécurité Incendie", date: "2024-02-25", type: "training", color: "bg-green-100 text-green-700 border-green-200" },
    { id: 5, title: "Clôture Action #402", date: "2024-02-28", type: "action", color: "bg-red-100 text-red-700 border-red-200" },
    { id: 6, title: "Audit Fournisseur Acme", date: "2024-02-05", type: "audit", color: "bg-blue-100 text-blue-700 border-blue-200" },
];

const daysOfWeek = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export default function PlanningPage() {
    const [currentDate, setCurrentDate] = useState(new Date(2024, 1, 1)); // Feb 2024 fixed for demo

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // 0 is Sunday

    // Adjust starting day to Monday (1) -> 0, Sunday (0) -> 6
    const startDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const getEventsForDay = (day: number) => {
        const dateStr = `2024-02-${day.toString().padStart(2, '0')}`;
        return events.filter(e => e.date === dateStr);
    };

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-gray-900 capitalize flex items-center gap-2">
                        <CalendarIcon className="text-blue-600" />
                        {currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                    </h2>
                    <div className="flex items-center bg-gray-100 rounded-lg p-1">
                        <button className="p-1 hover:bg-white rounded-md transition-shadow"><ChevronLeft size={20} /></button>
                        <button className="p-1 hover:bg-white rounded-md transition-shadow"><ChevronRight size={20} /></button>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                        <Filter size={16} /> Filtres
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-md transition-colors">
                        <Plus size={16} /> Nouvel Événement
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col">
                {/* Days Header */}
                <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
                    {daysOfWeek.map(day => (
                        <div key={day} className="py-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar Body */}
                <div className="grid grid-cols-7 flex-1 auto-rows-fr">
                    {Array.from({ length: startDay }).map((_, i) => (
                        <div key={`empty-${i}`} className="bg-gray-50/30 border-b border-r border-gray-100 min-h-[100px]"></div>
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const dayEvents = getEventsForDay(day);
                        const isToday = day === 12; // Mock Today

                        return (
                            <div key={day} className={cn(
                                "border-b border-r border-gray-100 p-2 min-h-[100px] relative group hover:bg-gray-50 transition-colors",
                                isToday && "bg-blue-50/30"
                            )}>
                                <span className={cn(
                                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mb-1",
                                    isToday ? "bg-blue-600 text-white" : "text-gray-700"
                                )}>
                                    {day}
                                </span>

                                <div className="space-y-1">
                                    {dayEvents.map(event => (
                                        <div key={event.id} className={cn(
                                            "text-[10px] px-1.5 py-1 rounded border truncate font-medium cursor-pointer hover:opacity-80 transition-opacity",
                                            event.color
                                        )}>
                                            {event.title}
                                        </div>
                                    ))}
                                </div>

                                {/* Add Button on Hover */}
                                <button className="absolute bottom-2 right-2 text-gray-300 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Plus size={16} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
