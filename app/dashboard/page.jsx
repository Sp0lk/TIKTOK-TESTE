"use client";

import React, { useEffect, useState } from "react";
import { MousePointer2, ShoppingCart, Activity, DollarSign, RefreshCw, AlertTriangle } from "lucide-react";
import Card from "../../components/Card";
import ParsedTable from "../../components/ParsedTable";
import SalesTable from "../../components/SalesTable";
import EventsTable from "../../components/EventsTable";
import RawTable from "../../components/RawTable";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [isMock, setIsMock] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/parsed");
      if (!res.ok) throw new Error();
      const json = await res.json();
      setData(json);
      setIsMock(false);
    } catch {
      setData({
        stats: { totalClicks: 0, totalIC: 0, totalPurchases: 0, totalRevenue: 0 },
        campaigns: [],
        adsets: [],
        creatives: [],
        events: [],
        sales: [],
        raw: []
      });
      setIsMock(true);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <div className="p-8 text-center">Carregando...</div>;

  return (
    <div className="min-h-screen">
      {isMock && (
        <div className="bg-yellow-100 border-b border-yellow-300 text-yellow-900 px-4 py-2 text-center flex justify-center items-center gap-2">
          <AlertTriangle size={16} /> Exibindo dados simulados.
        </div>
      )}

      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <h1 className="text-xl font-bold text-slate-900">TikTok Tracker</h1>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1 rounded ${activeTab === "overview" ? "bg-black text-white" : "bg-gray-200"}`}
          >
            Visão Geral
          </button>

          <button
            onClick={() => setActiveTab("raw")}
            className={`px-3 py-1 rounded ${activeTab === "raw" ? "bg-black text-white" : "bg-gray-200"}`}
          >
            Logs Brutos
          </button>

          <button onClick={fetchData} className="p-2">
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </header>

      <main className="p-6 space-y-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card title="Cliques" value={data.stats.totalClicks} icon={MousePointer2} color="blue" />
          <Card title="Initiate Checkout" value={data.stats.totalIC} icon={ShoppingCart} color="orange" />
          <Card title="Compras" value={data.stats.totalPurchases} icon={Activity} color="green" />
          <Card title="Receita" value={`R$ ${data.stats.totalRevenue.toFixed(2)}`} icon={DollarSign} color="purple" />
        </div>

        {activeTab === "overview" ? (
          <>
            <ParsedTable title="Campanhas" data={data.campaigns} type="campaign" />
            <ParsedTable title="Conjuntos" data={data.adsets} type="adset" />
            <ParsedTable title="Criativos" data={data.creatives} type="creative" />
            <SalesTable sales={data.sales} />
            <EventsTable events={data.events} />
          </>
        ) : (
          <RawTable requests={data.raw} />
        )}
      </main>
    </div>
  );
}
