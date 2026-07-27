import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getAlumnos, deleteAlumno } from "../../api/alumnos"
import toast from "react-hot-toast"
export default function AlumnoList() {
  const [alumnos, setAlumnos] = useState([])
  useEffect(() => { load() }, [])
  const load = async () => { const res = await getAlumnos(); setAlumnos(res.data) }
  const handleDelete = async (id) => { if (!confirm("¿Eliminar?")) return; await deleteAlumno(id); toast.success("Eliminado"); load() }
  return (
    <div className="p-4">
      <div className="flex justify-between mb-4"><h1 className="text-2xl font-bold">Alumnos</h1><Link to="/nuevo-alumno" className="bg-sky-700 text-white px-4 py-2 rounded">Nuevo</Link></div>
      <table className="w-full border"><thead><tr className="bg-gray-100"><th className="p-2">Nombre</th><th>Matricula</th><th>Carrera</th><th>Acciones</th></tr></thead>
      <tbody>{alumnos.map(a => (<tr key={a.id} className="border-t"><td className="p-2">{a.nombre} {a.apellido}</td><td>{a.matricula}</td><td>{a.carrera_nombre}</td><td className="flex gap-2 p-2"><Link to={`/editar-alumno/${a.id}`} className="text-blue-600">Editar</Link><button onClick={() => handleDelete(a.id)} className="text-red-600">Eliminar</button></td></tr>))}</tbody></table>
    </div>
  )
}