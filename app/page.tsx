"use client";

import { KpiCard } from "@/components/KpiCard";
import { ActionsChart, TrendChart } from "@/components/Chart";
import { FileText, CheckCircle2, AlertTriangle, Users } from "lucide-react";
import { Activity, ClipboardList } from "lucide-react"; // Added for new icons

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Tableau de Bord</h1>
          <p className="text-gray-500 mt-1 text-sm sm:text-base">Bienvenue sur votre espace Qualipro.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none bg-white p-2 sm:p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2 transition-all duration-200 shadow-sm hover:shadow-md">
            <span className="text-sm font-medium">Filtres</span>
          </button>
          <button className="flex-1 sm:flex-none bg-blue-600 p-2 sm:p-2.5 rounded-xl text-white hover:bg-blue-700 flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40">
            <span className="text-sm font-medium">+ Action</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <KpiCard
          title="Taux de Conformité"
          value="94%"
          trend="+2.5%"
          trendUp={true}
          icon={Activity}
          color="blue"
        />
        <KpiCard
          title="Actions en Cours"
          value="12"
          trend="-3"
          trendUp={true}
          icon={CheckCircle2}
          color="green"
        />
        <KpiCard
          title="Audits Planifiés"
          value="3"
          trend="Cette semaine"
          trendUp={true}
          icon={ClipboardList}
          color="purple"
        />
        <KpiCard
          title="Réclamations"
          value="5"
          trend="+1"
          trendUp={false}
          icon={AlertTriangle}
          color="red"
        />
      </div>

      {/* Charts Grid - Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1 */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Évolution de la Conformité</h3>
            <select className="text-sm border-gray-200 rounded-md bg-gray-50 px-2 py-1 focus:ring-blue-500">
              <option>Cette Année</option>
              <option>Mois Dernier</option>
            </select>
          </div>
          <TrendChart />
        </div>

        {/* Actions Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Répartition des Actions</h3>
            <button className="text-sm text-blue-600 hover:underline">Voir détails</button>
          </div>
          <ActionsChart />
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Dernières Activités</h3>
          <button className="text-sm text-gray-500 hover:text-gray-900 font-medium">Voir Tout</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 text-xs uppercase text-gray-500 font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-4">Sujet</th>
                <th className="px-6 py-4">Module</th>
                <th className="px-6 py-4">Responsable</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { subject: "Mise à jour procédure PR-001", module: "Documentation", user: "Alice Martin", date: "08 Fev 2026", status: "En Cours", color: "bg-blue-100 text-blue-700" },
                { subject: "Audit Interne Q1", module: "Audit", user: "Jean Dupont", date: "07 Fev 2026", status: "Planifié", color: "bg-purple-100 text-purple-700" },
                { subject: "Non-conformité #4023", module: "Qualité", user: "Paul Bernard", date: "06 Fev 2026", status: "Critique", color: "bg-red-100 text-red-700" },
                { subject: "Revue de Direction", module: "Réunion", user: "Sophie L.", date: "05 Fev 2026", status: "Terminé", color: "bg-green-100 text-green-700" },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{item.subject}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                      {item.module}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                      {item.user.split(" ").map((n) => n[0]).join("")}
                    </div>
                    {item.user}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.color}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
