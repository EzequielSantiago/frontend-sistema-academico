import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { createMateria, getMateria, updateMateria } from "../../api/materias"
import { getCarreras } from "../../api/carreras"
import toast from "react-hot-toast"
export default function MateriaForm() {
  const [form, setForm] = useState({ nombre: "", clave: "", creditos: "", carrera: "" })
  const [carreras, setCarreras] = useState([])
  const { id } = useParams(); const nav = useNavigate()
  useEffect(() => { getCarreras().then(r => setCarreras(r.data)); if (id) getMateria(id).then(r => setForm(r.data)) }, [id])
  const handle = async (e) => { e.preventDefault(); try { if (id) await updateMateria(id, form); else await createMateria(form); toast.success("Guardado"); nav("/materias") } catch (err) { toast.error(JSON.stringify(err.response?.data)) } }
  return (
    <form onSubmit={handle} className="max-w-md mx-auto p-4 flex flex-col gap-3"><h1 className="text-xl font-bold">{id? "Editar":"Nueva"} Materia</h1>
      <input className="border p-2 rounded" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required/>
      <input className="border p-2 rounded" placeholder="Clave" value={form.clave} onChange={e => setForm({...form, clave: e.target.value})} required/>
      <input className="border p-2 rounded" placeholder="Creditos" type="number" value={form.creditos} onChange={e => setForm({...form, creditos: e.target.value})} required/>
      <select className="border p-2 rounded" value={form.carrera} onChange={e => setForm({...form, carrera: e.target.value})} required><option value="">Selecciona carrera</option>{carreras.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select>
      <button className="bg-sky-700 text-white py-2 rounded">Guardar</button></form>
  )
}