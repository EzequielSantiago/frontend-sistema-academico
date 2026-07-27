import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getCarreras, deleteCarrera } from "../../api/carreras"
import toast from "react-hot-toast"
export default function CarreraList() {
  const [carreras, setCarreras] = useState([])
  useEffect(() => { load() }, [])
  const load = async () => { const res = await getCarreras(); setCarreras(res.data) }
  const handleDelete = async (id) => { if (!confirm("¿Eliminar carrera?")) return; await deleteCarrera(id); toast.success("Eliminada"); load() }
  return (
    <div className="p-4">
      <div className="flex justify-between mb-4"><h1 className="text-2xl font-bold">Carreras</h1><Link to="/nueva-carrera" className="bg-sky-700 text-white px-4 py-2 rounded">Nueva</Link></div>
      <table className="w-full border"><thead><tr className="bg-gray-100"><th className="p-2">Nombre</th><th>Clave</th><th>Acciones</th></tr></thead>
      <tbody>{carreras.map(c => (<tr key={c.id} className="border-t"><td className="p-2">{c.nombre}</td><td>{c.clave}</td><td className="flex gap-2 p-2"><Link to={`/editar-carrera/${c.id}`} className="text-blue-600">Editar</Link><button onClick={() => handleDelete(c.id)} className="text-red-600">Eliminar</button></td></tr>))}</tbody></table>
    </div>
  )
}