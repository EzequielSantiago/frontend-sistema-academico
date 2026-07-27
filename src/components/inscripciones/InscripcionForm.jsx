import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { createInscripcion, getInscripcion, updateInscripcion } from "../../api/inscripciones"
import { getAlumnos } from "../../api/alumnos"
import { getMaterias } from "../../api/materias"
import toast from "react-hot-toast"
export default function InscripcionForm() {
  const [form, setForm] = useState({ alumno: "", materia: "", calificacion: "" })
  const [alumnos, setAlumnos] = useState([]); const [materias, setMaterias] = useState([])
  const { id } = useParams(); const nav = useNavigate()
  useEffect(() => { getAlumnos().then(r => setAlumnos(r.data)); getMaterias().then(r => setMaterias(r.data)); if (id) getInscripcion(id).then(r => setForm(r.data)) }, [id])
  const handle = async (e) => { e.preventDefault(); const data = {...form, calificacion: form.calificacion === ""? null : parseFloat(form.calificacion) }; try { if (id) await updateInscripcion(id, data); else await createInscripcion(data); toast.success("Guardado"); nav("/inscripciones") } catch (err) { toast.error(JSON.stringify(err.response?.data)) } }
  return (
    <form onSubmit={handle} className="max-w-md mx-auto p-4 flex flex-col gap-3"><h1 className="text-xl font-bold">{id? "Editar":"Nueva"} Inscripcion</h1>
      <select className="border p-2 rounded" value={form.alumno} onChange={e => setForm({...form, alumno: e.target.value})} required><option value="">Selecciona alumno</option>{alumnos.map(a => <option key={a.id} value={a.id}>{a.nombre} {a.apellido}</option>)}</select>
      <select className="border p-2 rounded" value={form.materia} onChange={e => setForm({...form, materia: e.target.value})} required><option value="">Selecciona materia</option>{materias.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}</select>
      <input className="border p-2 rounded" placeholder="Calificacion (opcional)" type="number" step="0.1" value={form.calificacion?? ""} onChange={e => setForm({...form, calificacion: e.target.value})}/>
      <button className="bg-sky-700 text-white py-2 rounded">Guardar</button></form>
  )
}