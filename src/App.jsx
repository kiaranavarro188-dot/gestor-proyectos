import { useState } from 'react';

function App() {
  const [proyectos, setProyectos] = useState([
    { id: 'PRJ-001', proyecto: 'Rediseño Web', responsable: 'Juan Pérez', estado: 'En progreso', prioridad: 'Alta', inicio: '01/05/2024', fin: '30/06/2024' },
    { id: 'PRJ-002', proyecto: 'App Móvil', responsable: 'María Gómez', estado: 'Pendiente', prioridad: 'Media', inicio: '10/05/2024', fin: '15/07/2024' },
    { id: 'PRJ-003', proyecto: 'Migración de Servidores', responsable: 'Carlos López', estado: 'Completado', prioridad: 'Alta', inicio: '15/04/2024', fin: '20/05/2024' },
    { id: 'PRJ-004', proyecto: 'Integración API', responsable: 'Ana Torres', estado: 'En progreso', prioridad: 'Media', inicio: '20/05/2024', fin: '10/06/2024' },
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
        
        {/* HEADER AZUL SUPERIOR */}
        <div className="bg-blue-600 p-6 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 text-white">
              <span className="text-2xl">📋</span>
              <h1 className="text-2xl font-bold">Gestión de Proyectos</h1>
            </div>
            <p className="text-blue-100 text-sm ml-8">Administra y controla los proyectos del equipo</p>
          </div>
          <button className="bg-blue-500 hover:bg-blue-400 text-white px-5 py-2 rounded-lg font-bold flex items-center gap-2 transition-all shadow-md">
            <span>+</span> Nuevo Proyecto
          </button>
        </div>

        {/* BARRA DE FILTROS (Igual a la imagen) */}
        <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 items-center bg-white">
          <div className="relative flex-1 min-w-[200px]">
            <input 
              type="text" 
              placeholder="Buscar proyecto..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
          
          <select className="border border-gray-300 rounded-lg px-4 py-2 text-gray-600 outline-none">
            <option>Estado: Todos</option>
          </select>
          
          <select className="border border-gray-300 rounded-lg px-4 py-2 text-gray-600 outline-none">
            <option>Prioridad: Todas</option>
          </select>

          <div className="flex gap-2">
            <button className="border border-gray-300 px-4 py-2 rounded-lg text-gray-600 flex items-center gap-2 hover:bg-gray-50">
              📊 Columnas
            </button>
            <button className="border border-gray-300 px-4 py-2 rounded-lg text-gray-600 flex items-center gap-2 hover:bg-gray-50">
              📥 Exportar
            </button>
          </div>
        </div>

        {/* TABLA PRINCIPAL */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white uppercase text-xs tracking-wider">
                <th className="p-4"><input type="checkbox" className="rounded" /></th>
                <th className="p-4 font-semibold">ID ⇅</th>
                <th className="p-4 font-semibold">Proyecto ⇅</th>
                <th className="p-4 font-semibold">Responsable ⇅</th>
                <th className="p-4 font-semibold text-center">Estado ⇅</th>
                <th className="p-4 font-semibold text-center">Prioridad ⇅</th>
                <th className="p-4 font-semibold text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {proyectos.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4"><input type="checkbox" className="rounded" /></td>
                  <td className="p-4 font-bold text-blue-600">{p.id}</td>
                  <td className="p-4 font-medium text-gray-800">{p.proyecto}</td>
                  <td className="p-4 text-gray-600">{p.responsable}</td>
                  <td className="p-4 text-center">
                    <span className={`px-4 py-1 rounded-full text-xs font-bold border ${
                      p.estado === 'Completado' ? 'bg-green-100 text-green-700 border-green-200' : 
                      p.estado === 'En progreso' ? 'bg-blue-50 text-blue-600 border-blue-200' : 
                      'bg-gray-100 text-gray-500 border-gray-200'
                    }`}>
                      ● {p.estado}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`px-3 py-1 rounded text-xs font-bold ${
                      p.prioridad === 'Alta' ? 'text-red-600 bg-red-50 border border-red-100' : 'text-orange-600 bg-orange-50 border border-orange-100'
                    }`}>
                      {p.prioridad}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 text-blue-500 border border-blue-100 rounded-lg hover:bg-blue-50">✏️</button>
                      <button className="p-2 text-red-500 border border-red-100 rounded-lg hover:bg-red-50">🗑️</button>
                      <button className="p-2 text-gray-400 hover:text-gray-600">⋮</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINACIÓN INFERIOR */}
        <div className="p-4 bg-white border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
          <div>Mostrando 1 a {proyectos.length} de {proyectos.length} proyectos</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">{'<'}</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded font-bold">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">{'>'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;