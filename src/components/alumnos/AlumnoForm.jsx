import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { createAlumno, getAlumno, updateAlumno } from "../../api/alumnos"
import { getCarreras } from "../../api/carreras"
import toast from "react-hot-toast"
export default function AlumnoForm() {
  const [form, setForm] = useState({ nombre: "", apellido: "", matricula: "", correo: "", carrera: "" })
  const [carreras, setCarreras] = useState([])
  const { id } = useParams(); const nav = useNavigate()
  useEffect(() => { getCarreras().then(r => setCarreras(r.data)); if (id) getAlumno(id).then(r => setForm(r.data)) }, [id])
  const handle = async (e) => { e.preventDefault(); try { if (id) await updateAlumno(id, form); else await createAlumno(form); toast.success("Guardado"); nav("/") } catch (err) { toast.error(JSON.stringify(err.response?.data)) } }
  return (
    <form onSubmit={handle} className="max-w-md mx-auto p-4 flex flex-col gap-3">
      <h1 className="text-xl font-bold">{id? "Editar":"Nuevo"} Alumno</h1>
      <input className="border p-2 rounded" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required/>
      <input className="border p-2 rounded" placeholder="Apellido" value={form.apellido} onChange={e => setForm({...form, apellido: e.target.value})} required/>
      <input className="border p-2 rounded" placeholder="Matricula" value={form.matricula} onChange={e => setForm({...form, matricula: e.target.value})} required/>
      <input className="border p-2 rounded" placeholder="Correo" type="email" value={form.correo} onChange={e => setForm({...form, correo: e.target.value})} required/>
      <select className="border p-2 rounded" value={form.carrera} onChange={e => setForm({...form, carrera: e.target.value})} required><option value="">Selecciona carrera</option>{carreras.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select>
      <button className="bg-sky-700 text-white py-2 rounded">Guardar</button>
    </form>
  )
}