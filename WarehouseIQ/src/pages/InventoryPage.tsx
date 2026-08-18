import React, { useState } from 'react';
import {
  Boxes,
  Search,
  Filter,
  ArrowUpRight,
  TrendingDown,
  TrendingUp,
  RotateCcw,
  Truck,
  ShieldAlert,
  Sparkles,
  Plus,
  Minus,
  CheckCircle2
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface InventoryPageProps {
  onNavigate: (route: string) => void;
}

export const InventoryPage: React.FC<InventoryPageProps> = ({ onNavigate }) => {
  const { products, racks, updateStock, receiveInboundPO } = useWarehouse();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [selectedAbc, setSelectedAbc] = useState<string>('ALL');

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = selectedZone === 'ALL' || p.zone === selectedZone;
    const matchesAbc = selectedAbc === 'ALL' || p.abcClass === selectedAbc;
    return matchesSearch && matchesZone && matchesAbc;
  });

  const totalUnits = products.reduce((acc, p) => acc + p.stockQty, 0);
  const totalAllocated = products.reduce((acc, p) => acc + p.allocatedQty, 0);
  const lowStockCount = products.filter((p) => p.stockQty <= p.reorderPoint).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
            <Boxes className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Multi-Zone Smart Inventory Matrix
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">
                FEFO / ABC ENGINE
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              Live stock levels, DOI predictive countdown, lot expiry tracking, and inbound PO dock ingestion.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => receiveInboundPO('SKU-TECH-003', 25)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition"
          >
            <Truck className="w-4 h-4" />
            <span>Receive PO-2026-101 (+25 Tech)</span>
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Stock on Hand</span>
          <div className="text-2xl font-bold text-white mt-1">{totalUnits} Units</div>
          <span className="text-xs text-slate-500 font-mono">{totalAllocated} Allocated to Active Waves</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-amber-400 font-semibold uppercase">Low Stock / Reorder Triggered</span>
          <div className="text-2xl font-bold text-amber-400 mt-1">{lowStockCount} SKUs</div>
          <span className="text-xs text-amber-500/80 font-mono">Automated Supplier POs Drafted</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-cyan-400 font-semibold uppercase">Quarantine Bay (BIN_Q1)</span>
          <div className="text-2xl font-bold text-cyan-400 mt-1">4 Units Defect Hold</div>
          <span className="text-xs text-cyan-500/80 font-mono">Supplier RMA #RMA-2026-44 In Progress</span>
        </div>
      </div>

      {/* Search & Filter Matrix */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search SKU, Product Name, Supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-bold mr-1">Zone:</span>
          {['ALL', 'ZONE_A', 'ZONE_B', 'ZONE_C', 'ZONE_D'].map((z) => (
            <button
              key={z}
              onClick={() => {
                setSelectedZone(z);
                sound.click();
              }}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                selectedZone === z ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {z.replace('_', ' ')}
            </button>
          ))}

          <span className="text-xs text-slate-400 font-bold ml-2 mr-1">ABC:</span>
          {['ALL', 'A', 'B', 'C'].map((abc) => (
            <button
              key={abc}
              onClick={() => {
                setSelectedAbc(abc);
                sound.click();
              }}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition ${
                selectedAbc === abc ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {abc}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory SKU Table */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/60 border-b border-slate-800 text-slate-400 font-mono uppercase">
              <tr>
                <th className="p-4">SKU / Item Name</th>
                <th className="p-4">Zone & Bin</th>
                <th className="p-4">ABC / DOI</th>
                <th className="p-4">Stock Levels</th>
                <th className="p-4">Unit Price</th>
                <th className="p-4">Supplier Lead Time</th>
                <th className="p-4 text-right">Quick Restock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredProducts.map((prod) => {
                const isLow = prod.stockQty <= prod.reorderPoint;
                return (
                  <tr key={prod.sku} className="hover:bg-slate-900/90 transition">
                    <td className="p-4">
                      <div className="font-mono font-bold text-white">{prod.sku}</div>
                      <div className="text-slate-300 font-medium">{prod.name}</div>
                      <div className="text-[10px] text-slate-500">{prod.category}</div>
                    </td>

                    <td className="p-4">
                      <div className="font-mono font-semibold text-cyan-400">{prod.bin}</div>
                      <div className="text-[10px] text-slate-400">{prod.zone.replace('_', ' ')}</div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                            prod.abcClass === 'A'
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                              : prod.abcClass === 'B'
                              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          Class {prod.abcClass}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        DOI: <strong className={isLow ? 'text-red-400 font-bold' : 'text-slate-200'}>{prod.daysOfInventory} days</strong>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono text-sm font-bold ${isLow ? 'text-red-400' : 'text-emerald-400'}`}>
                          {prod.stockQty} Units
                        </span>
                        {isLow && (
                          <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded font-semibold">
                            LOW
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        Avail: {prod.availableQty} | Reorder: {prod.reorderPoint}
                      </div>
                    </td>

                    <td className="p-4 font-mono text-slate-200 font-semibold">
                      ${prod.unitPrice.toFixed(2)}
                    </td>

                    <td className="p-4">
                      <div className="text-slate-300">{prod.supplier}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{prod.leadTimeDays} days transit</div>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            updateStock(prod.sku, -5);
                            sound.click();
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                          title="Reduce stock by 5"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            updateStock(prod.sku, 10);
                            sound.success();
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition flex items-center gap-1"
                          title="Restock +10"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+10</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
