import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getInscripciones, deleteInscripcion } from "../../api/inscripciones"
import toast from "react-hot-toast"
export default function InscripcionList() {
  const [list, setList] = useState([])
  useEffect(() => { load() }, [])
  const load = async () => { const res = await getInscripciones(); setList(res.data) }
  const handleDelete = async (id) => { if (!confirm("¿Eliminar?")) return; await deleteInscripcion(id); toast.success("Eliminada"); load() }
  return (
    <div className="p-4"><div className="flex justify-between mb-4"><h1 className="text-2xl font-bold">Inscripciones</h1><Link to="/nueva-inscripcion" className="bg-sky-700 text-white px-4 py-2 rounded">Nueva</Link></div>
    <table className="w-full border"><thead><tr className="bg-gray-100"><th className="p-2">Alumno</th><th>Materia</th><th>Calif</th><th>Acciones</th></tr></thead>
    <tbody>{list.map(i => (<tr key={i.id} className="border-t"><td className="p-2">{i.alumno_nombre}</td><td>{i.materia_nombre}</td><td>{i.calificacion?? "-"}</td><td className="flex gap-2 p-2"><Link to={`/editar-inscripcion/${i.id}`} className="text-blue-600">Editar</Link><button onClick={() => handleDelete(i.id)} className="text-red-600">Eliminar</button></td></tr>))}</tbody></table></div>
  )
}