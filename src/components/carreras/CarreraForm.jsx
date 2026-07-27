import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { createCarrera, getCarrera, updateCarrera } from "../../api/carreras"
import toast from "react-hot-toast"
export default function CarreraForm() {
  const [form, setForm] = useState({ nombre: "", clave: "" })
  const { id } = useParams(); const nav = useNavigate()
  useEffect(() => { if (id) getCarrera(id).then(r => setForm(r.data)) }, [id])
  const handle = async (e) => { e.preventDefault(); try { if (id) await updateCarrera(id, form); else await createCarrera(form); toast.success("Guardado"); nav("/carreras") } catch { toast.error("Error: clave duplicada") } }
  return (
    <form onSubmit={handle} className="max-w-md mx-auto p-4 flex flex-col gap-3">
      <h1 className="text-xl font-bold">{id? "Editar":"Nueva"} Carrera</h1>
      <input className="border p-2 rounded" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required/>
      <input className="border p-2 rounded" placeholder="Clave ej ISC" value={form.clave} onChange={e => setForm({...form, clave: e.target.value})} required/>
      <button className="bg-sky-700 text-white py-2 rounded">Guardar</button>
    </form>
  )
}