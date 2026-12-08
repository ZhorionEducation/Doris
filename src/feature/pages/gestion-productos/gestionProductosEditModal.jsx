import { useState } from 'react'

const UNIDADES = ['Unidad', 'Caja', 'Paquete', 'Kilogramo', 'Litro']
const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const labelCls = 'mb-1.5 block text-sm font-semibold text-[#3D2C33]'

export default function ProductoEdit({ producto, categorias, productosExistentes, onCancel, onSaved }) {
  const [form, setForm] = useState({
    sku: producto.sku,
    nombre: producto.nombre,
    categoria_id: String(producto.categoria_id),
    stock: String(producto.stock),
    stock_minimo: String(producto.stock_minimo),
    costo_unitario: String(producto.costo_unitario),
    precio_venta: String(producto.precio_venta),
    unidad_medida: producto.unidad_medida,
    estado: producto.estado,
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const sku = form.sku.trim()
    const nombre = form.nombre.trim()
    const stock = Number(form.stock)
    const stock_minimo = Number(form.stock_minimo)
    const costo_unitario = Number(form.costo_unitario)
    const precio_venta = Number(form.precio_venta)

    if (!sku || !nombre || !form.categoria_id) {
      setError('SKU, nombre y categoría son campos obligatorios.')
      return
    }
    if (isNaN(stock) || stock < 0 || isNaN(stock_minimo) || stock_minimo < 0 || isNaN(costo_unitario) || costo_unitario < 0 || isNaN(precio_venta) || precio_venta < 0) {
      setError('Los valores numéricos de stock, costo y precio deben ser mayores o iguales a 0.')
      return
    }
    if (precio_venta <= costo_unitario) {
      setError('El precio de venta debe ser mayor al costo unitario.')
      return
    }
    // CA-COM-23: Validar que el nombre modificado no genere duplicidad con otro producto
    if (productosExistentes.some((p) => p.nombre.toLowerCase() === nombre.toLowerCase() && p.id !== producto.id)) {
      setError('Ya existe otro producto registrado con ese nombre.')
      return
    }
    if (productosExistentes.some((p) => p.sku.toLowerCase() === sku.toLowerCase() && p.id !== producto.id)) {
      setError('Ya existe otro producto registrado con ese SKU.')
      return
    }

    onSaved({
      ...producto,
      sku,
      nombre,
      categoria_id: Number(form.categoria_id),
      stock,
      stock_minimo,
      costo_unitario,
      precio_venta,
      unidad_medida: form.unidad_medida,
      estado: form.estado,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-5 text-[15px] text-[#3D2C33] md:p-6">
      {error && (
        <p className="rounded-[10px] border border-[#F5C2C7] bg-[#FDF2F4] px-3 py-2 text-sm text-[#B3261E]">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="edit-sku" className={labelCls}>SKU *</label>
          <input id="edit-sku" name="sku" value={form.sku} onChange={handleChange} className={control} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="edit-nombre" className={labelCls}>Nombre *</label>
          <input id="edit-nombre" name="nombre" value={form.nombre} onChange={handleChange} className={control} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="edit-categoria" className={labelCls}>Categoría *</label>
          <select id="edit-categoria" name="categoria_id" value={form.categoria_id} onChange={handleChange} className={control}>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="edit-unidad" className={labelCls}>Unidad de medida *</label>
          <select id="edit-unidad" name="unidad_medida" value={form.unidad_medida} onChange={handleChange} className={control}>
            {UNIDADES.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="edit-stock" className={labelCls}>Stock actual *</label>
          <input id="edit-stock" type="number" min="0" name="stock" value={form.stock} onChange={handleChange} className={control} />
        </div>
        <div>
          <label htmlFor="edit-stock-min" className={labelCls}>Stock mínimo *</label>
          <input id="edit-stock-min" type="number" min="0" name="stock_minimo" value={form.stock_minimo} onChange={handleChange} className={control} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="edit-costo" className={labelCls}>Costo unitario *</label>
          <input id="edit-costo" type="number" min="0" name="costo_unitario" value={form.costo_unitario} onChange={handleChange} className={control} />
        </div>
        <div>
          <label htmlFor="edit-precio" className={labelCls}>Precio de venta *</label>
          <input id="edit-precio" type="number" min="0" name="precio_venta" value={form.precio_venta} onChange={handleChange} className={control} />
        </div>
      </div>

      <div>
        <label htmlFor="edit-estado" className={labelCls}>Estado</label>
        <select id="edit-estado" name="estado" value={form.estado} onChange={handleChange} className={control}>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>

      <footer className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] pt-4 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] ${focus}`}>
          Cancelar
        </button>
        <button type="submit" className={`min-h-11 rounded-[10px] bg-[#B83A6E] px-5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}>
          Guardar cambios
        </button>
      </footer>
    </form>
  )
}