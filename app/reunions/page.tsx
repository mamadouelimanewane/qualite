"use client";

import { Calendar, Clock, Users, FileText, Plus, Search, Filter, CheckCircle2, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const meetings = [
    {
        id: "MTG-2024-001",
        title: "Revue de Direction Q1 2024",
        type: "Revue de Direction",
        date: "15 Jan 2024",
        time: "09:00 - 12:00",
        organizer: "Direction Générale",
        attendees: 8,
        status: "Clôturée",
        actions: 5
    },
    {
        id: "MTG-2024-002",
        title: "Comité Pilotage Projet ERP",
        type: "Comité Projet",
        date: "20 Fev 2024",
        time: "14:00 - 16:00",
        organizer: "DSI",
        attendees: 12,
        status: "Planifiée",
        actions: 0
    },
    {
        id: "MTG-2024-003",
        title: "Point Sécurité Hebdomadaire",
        type: "HSE",
        date: "12 Fev 2024",
        time: "10:00 - 10:30",
        organizer: "Resp. HSE",
        attendees: 5,
        status: "Terminée",
        actions: 2
    },
    {
        id: "MTG-2024-004",
        title: "Revue de Processus Production",
        type: "Processus",
        date: "05 Mar 2024",
        time: "10:00 - 12:00",
        organizer: "Resp. Prod",
        attendees: 4,
        status: "Brouillon",
        actions: 0
    }
];

export default function MeetingsPage() {
    return (
        <div className="space-y-6">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Total Réunions (Année)</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">24</h3>
                    </div>
                    <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
                        <Users size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Taux de Présence</p>
                        <h3 className="text-2xl font-bold text-green-600 mt-1">92%</h3>
                    </div>
                    <div className="bg-green-50 p-2.5 rounded-lg text-green-600">
                        <CheckCircle2 size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Actions Générées</p>
                        <h3 className="text-2xl font-bold text-orange-600 mt-1">15</h3>
                    </div>
                    <div className="bg-orange-50 p-2.5 rounded-lg text-orange-600">
                        <FileText size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-semibold uppercase">Prochaine Revue</p>
                        <h3 className="text-2xl font-bold text-purple-600 mt-1">15 Mar</h3>
                    </div>
                    <div className="bg-purple-50 p-2.5 rounded-lg text-purple-600">
                        <Calendar size={20} />
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative flex-1 w-full sm:max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher une réunion..."
                        className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                        <Filter size={16} />
                        Filtres
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-md transition-colors">
                        <Plus size={16} />
                        Planifier Réunion
                    </button>
                </div>
            </div>

            {/* Meetings Components */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {meetings.map((meeting) => (
                    <div key={meeting.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group relative">
                        <div className="flex justify-between items-start mb-3">
                            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">
                                {meeting.type}
                            </span>
                            <button className="text-gray-400 hover:text-gray-600">
                                <MoreHorizontal size={16} />
                            </button>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                            {meeting.title}
                        </h3>

                        <div className="flex flex-col gap-2 mt-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-gray-400" />
                                <span>{meeting.date}</span>
                                <span className="mx-1 text-gray-300">|</span>
                                <Clock size={14} className="text-gray-400" />
                                <span>{meeting.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users size={14} className="text-gray-400" />
                                <span>Organisé par : <strong>{meeting.organizer}</strong> ({meeting.attendees} part.)</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-50 mt-4 pt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className={cn(
                                    "w-2 h-2 rounded-full",
                                    meeting.status === "Clôturée" ? "bg-green-500" :
                                        meeting.status === "Planifiée" ? "bg-blue-500" :
                                            meeting.status === "Terminée" ? "bg-gray-500" : "bg-orange-300"
                                )} />
                                <span className="text-xs font-medium text-gray-500">{meeting.status}</span>
                            </div>

                            {meeting.actions > 0 && (
                                <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full flex items-center gap-1">
                                    <FileText size={12} />
                                    {meeting.actions} Actions
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
