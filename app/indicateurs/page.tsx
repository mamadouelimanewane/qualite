"use client";

import { Activity, TrendingUp, TrendingDown, Target, AlertTriangle, Calendar as CalendarIcon, Download as DownloadIcon } from "lucide-react";
import { AreaChart, Area, BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', satisfaction: 85, nps: 40, recl: 12 },
    { name: 'Fev', satisfaction: 88, nps: 45, recl: 8 },
    { name: 'Mar', satisfaction: 87, nps: 42, recl: 10 },
    { name: 'Avr', satisfaction: 90, nps: 50, recl: 5 },
    { name: 'Mai', satisfaction: 92, nps: 55, recl: 4 },
    { name: 'Juin', satisfaction: 89, nps: 48, recl: 7 },
];

export default function IndicatorsPage() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Tableau de Bord Stratégique</h2>
                    <p className="text-gray-500 text-sm">Suivi des performances et indicateurs clés.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                        <CalendarIcon size={16} />
                        Cette année
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-md transition-colors">
                        <DownloadIcon size={16} />
                        Exporter PDF
                    </button>
                </div>
            </div>

            {/* KPI Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-4 opacity-20">
                        <Target size={100} />
                    </div>
                    <h3 className="text-blue-100 font-semibold mb-1">Satisfaction Client</h3>
                    <div className="text-4xl font-bold mb-4">92%</div>
                    <div className="flex items-center text-sm bg-white/20 w-fit px-2 py-1 rounded">
                        <TrendingUp size={16} className="mr-1" />
                        +2% vs Objectif
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Taux de Service</h3>
                            <div className="text-3xl font-bold text-gray-900 mt-1">98.5%</div>
                        </div>
                        <div className="bg-green-50 p-2 rounded-lg text-green-600">
                            <Activity size={24} />
                        </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.5%' }}></div>
                    </div>
                    <p className="text-xs text-green-600 font-medium">Excellent (Cible > 98%)</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Coût Non-Qualité</h3>
                            <div className="text-3xl font-bold text-gray-900 mt-1">12k €</div>
                        </div>
                        <div className="bg-red-50 p-2 rounded-lg text-red-600">
                            <AlertTriangle size={24} />
                        </div>
                    </div>
                    <div className="flex items-center text-sm text-red-600 font-medium mt-2">
                        <TrendingDown size={16} className="mr-1 transform rotate-180" /> {/* Arrow pointing up actually means cost increase is bad, usually red arrow down means good decrease, but here trending up cost is bad */}
                        +5% vs Budget
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Due aux rebuts production mars</p>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Évolution Satisfaction & NPS</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSat" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                                <Area type="monotone" dataKey="satisfaction" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSat)" strokeWidth={3} name="Satisfaction %" />
                                <Area type="monotone" dataKey="nps" stroke="#8b5cf6" fill="none" strokeWidth={3} name="NPS" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Réclamations Clients</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsBar data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="recl" fill="#ef4444" radius={[4, 4, 0, 0]} name="Nombre Réclamations" barSize={40} />
                            </RechartsBar>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
