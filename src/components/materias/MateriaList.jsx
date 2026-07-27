import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getMaterias, deleteMateria } from "../../api/materias"
import toast from "react-hot-toast"
export default function MateriaList() {
  const [materias, setMaterias] = useState([])
  useEffect(() => { load() }, [])
  const load = async () => { const res = await getMaterias(); setMaterias(res.data) }
  const handleDelete = async (id) => { if (!confirm("¿Eliminar?")) return; await deleteMateria(id); toast.success("Eliminada"); load() }
  return (
    <div className="p-4"><div className="flex justify-between mb-4"><h1 className="text-2xl font-bold">Materias</h1><Link to="/nueva-materia" className="bg-sky-700 text-white px-4 py-2 rounded">Nueva</Link></div>
    <table className="w-full border"><thead><tr className="bg-gray-100"><th className="p-2">Nombre</th><th>Clave</th><th>Creditos</th><th>Carrera</th><th>Acciones</th></tr></thead>
    <tbody>{materias.map(m => (<tr key={m.id} className="border-t"><td className="p-2">{m.nombre}</td><td>{m.clave}</td><td>{m.creditos}</td><td>{m.carrera_nombre}</td><td className="flex gap-2 p-2"><Link to={`/editar-materia/${m.id}`} className="text-blue-600">Editar</Link><button onClick={() => handleDelete(m.id)} className="text-red-600">Eliminar</button></td></tr>))}</tbody></table></div>
  )
}