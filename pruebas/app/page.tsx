"use client";
import React, { useState, useMemo } from 'react';
import Image from 'next/image'; 
import FiltroHabitaciones from './FiltroHabitaciones'; 

// 1. Definimos la estructura exacta que tendrá cada habitación
interface Habitacion {
  id: number;
  nombre: string;
  descripcion: string;
  equipamiento: string[];
  precio: number;
  capacidad: number;
  imagen: string;
}

// 2. Le decimos a TS que este arreglo es estrictamente de tipo "Habitacion"
const HABITACIONES: Habitacion[] = [
  {
    id: 1,
    nombre: "Habitación Standard",
    descripcion: "Es una habitación más económica del hotel. Ideal para viajeros de paso o personas que priorizan la exploración de la ciudad sobre la estancia en el cuarto.",
    equipamiento: ["Cama Queen", "Wi-Fi de alta velocidad", "Smart TV con streaming", "Escritorio ergonómico"],
    precio: 80,
    capacidad: 2,
    imagen: "https://images.unsplash.com/photo-1611892440504-42a792e24d32"
  },
  {
    id: 2,
    nombre: "Habitación Superior / Deluxe",
    descripcion: "Pensada para parejas o turistas que buscan una mejor experiencia y comodidad y mejores vistas sin pagar tanto dinero.",
    equipamiento: ["Cama King", "Balcón privado o vista panorámica", "Minibar premium", "Tina de baño"],
    precio: 150,
    capacidad: 2,
    imagen: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
  },
  {
    id: 3,
    nombre: "Executive Suite",
    descripcion: "Diseñada específicamente para el viajeros de negocios o el nómada digital que necesita un entorno de 'Workation'.",
    equipamiento: ["Zona de estar separada", "Escritorio de oficina con silla", "Cafetera Nespresso"],
    precio: 380,
    capacidad: 2,
    imagen: "https://images.unsplash.com/photo-1566665797739-1674de7a421a"
  },
  {
    id: 4,
    nombre: "Family Suite",
    descripcion: "Ideal para familias que buscan estar juntas sin sacrificar la privacidad de los padres.",
    equipamiento: ["Dos ambientes conectados", "Camas twin adicionales", "Pequeña cocineta", "Smart TV extra"],
    precio: 420,
    capacidad: 5,
    imagen: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
  }
];

export default function ReservasPage() {
  // TypeScript infiere automáticamente que estos estados son de tipo "number"
  const [seleccionadaId, setSeleccionadaId] = useState(1);
  const [noches, setNoches] = useState(1);
  const [filtroHuespedes, setFiltroHuespedes] = useState(0);

  const habitacionesFiltradas = useMemo(() => {
    return HABITACIONES.filter(hab => filtroHuespedes === 0 || hab.capacidad >= filtroHuespedes);
  }, [filtroHuespedes]);

  const seleccionada = useMemo(() => 
    HABITACIONES.find(h => h.id === seleccionadaId), [seleccionadaId]
  );

  const habitacionSegura = seleccionada || habitacionesFiltradas[0] || HABITACIONES[0];
  const subtotal = habitacionSegura.precio * noches;

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900">
      <div className="max-w-6xl mx-auto p-4 md:p-10">
        
        <header className="mb-12">
          <div className="flex flex-col items-center gap-4 mb-8 md:flex-row md:justify-start">
            <Image 
              src="/logo_royal_palm.png" 
              alt="Logo Royal Palm Hotel"
              width={200}
              height={100}
              className="h-20 w-auto object-contain" 
              priority 
            />
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 text-center md:text-left md:ml-4">
              Catálogo de Habitaciones
            </h1>
          </div>

          <FiltroHabitaciones onFiltrar={setFiltroHuespedes} />
          
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            {habitacionesFiltradas.length > 0 ? (
              habitacionesFiltradas.map((hab) => (
                <div 
                  key={hab.id}
                  onClick={() => setSeleccionadaId(hab.id)}
                  className={`group cursor-pointer bg-white rounded-3xl overflow-hidden border-2 transition-all duration-300 flex flex-col sm:flex-row ${
                    seleccionadaId === hab.id ? 'border-amber-500 ring-4 ring-amber-50/50 shadow-xl' : 'border-transparent shadow-md hover:shadow-lg'
                  }`}
                >
                  <div className="relative w-full sm:w-72 h-48 sm:h-auto overflow-hidden">
                    <img src={hab.imagen} alt={hab.nombre} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-800 leading-tight">{hab.nombre}</h3>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${seleccionadaId === hab.id ? 'border-amber-500 bg-amber-500' : 'border-slate-300'}`}>
                        {seleccionadaId === hab.id && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-2 italic">"{hab.descripcion}"</p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-black text-slate-900">${hab.precio}</span>
                        <span className="text-slate-400 text-xs ml-1">/ noche</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 bg-white rounded-3xl border border-slate-200">
                <p className="text-slate-500 font-semibold">No hay habitaciones disponibles para esta cantidad de huéspedes.</p>
              </div>
            )}
          </div>

          {/* --- PANEL DE COTIZACIÓN TIPO DOCUMENTO --- */}
          <div className="lg:col-span-1">
            <div className="bg-[#fcfbf9] rounded-sm border border-slate-200 p-8 text-slate-800 sticky top-10 shadow-2xl">
              
              <div className="flex items-center gap-3 border-b-2 border-amber-500/30 pb-4 mb-6">
                <Image 
                  src="/logo_royal_palm.png" 
                  alt="Royal Palm Logo" 
                  width={100}
                  height={50}
                  className="h-10 w-auto object-contain" 
                />
                <span className="text-xl font-bold text-amber-700 tracking-wide">Royal Palm</span>
              </div>

              <h2 className="text-2xl font-extrabold mb-2 text-slate-900">Cotización de precio</h2>
              <p className="text-xs text-slate-600 mb-8">Comprobante de cotización para su estancia. No constituye reserva.</p>

              <div className="space-y-4 text-sm mb-8">
                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-5 font-bold text-slate-900">Habitación:</span>
                  <span className="col-span-7 text-slate-700">{habitacionSegura.nombre}</span>
                </div>
                
                <div className="grid grid-cols-12 gap-2 items-center">
                  <span className="col-span-5 font-bold text-slate-900">Noches:</span>
                  <div className="col-span-7">
                    <input 
                      type="number" min="1" value={noches}
                      // 3. Le decimos a TS exactamente qué tipo de evento emite este input
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNoches(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 bg-white border border-slate-300 rounded p-1 text-slate-700 focus:ring-1 focus:ring-amber-500 outline-none text-sm" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-5 font-bold text-slate-900">Capacidad:</span>
                  <span className="col-span-7 text-slate-700">{habitacionSegura.capacidad} huésped(es)</span>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-300">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-slate-900 text-sm">Precio por noche:</span>
                  <span className="text-slate-700 font-mono">${habitacionSegura.precio.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold text-slate-900">Total estimado:</span>
                  <span className="text-xl font-black text-slate-900 font-mono">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button className="w-full bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z" /></svg>
                  Imprimir PDF
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}