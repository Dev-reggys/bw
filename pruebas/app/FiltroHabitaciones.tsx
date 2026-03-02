"use client";
import React from 'react';

// 1. Interfaz de TypeScript para las propiedades (props)
interface FiltroHabitacionesProps {
  onFiltrar: (huespedes: number) => void;
}

export default function FiltroHabitaciones({ onFiltrar }: FiltroHabitacionesProps) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap gap-4 items-center justify-between w-full">
      <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
        
        {/* Filtro de Fechas Reales (Entrada y Salida) */}
        <div className="flex gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase ml-1">Entrada</span>
            <input 
              type="date" 
              className="text-sm font-semibold p-2 bg-slate-50 rounded-lg border-none focus:ring-2 focus:ring-amber-500 outline-none cursor-pointer" 
            />
          </div>
          
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase ml-1">Salida</span>
            <input 
              type="date" 
              className="text-sm font-semibold p-2 bg-slate-50 rounded-lg border-none focus:ring-2 focus:ring-amber-500 outline-none cursor-pointer" 
            />
          </div>
        </div>

        {/* Filtro de Huéspedes con TypeScript en el evento */}
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase ml-1">Huéspedes</span>
          <select 
            className="text-sm font-semibold p-2 bg-slate-50 rounded-lg border-none outline-none cursor-pointer"
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onFiltrar(Number(e.target.value))}
          >
            <option value={0}>Todas</option>
            <option value={1}>1 Adulto</option>
            <option value={2}>2 Adultos</option>
            <option value={4}>Familia (4+)</option>
          </select>
        </div>

      </div>

      {/* Botón */}
      <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-amber-100 w-full md:w-auto">
        Actualizar
      </button>
    </div>
  );
}