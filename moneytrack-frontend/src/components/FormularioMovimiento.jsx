import { useState, useEffect } from 'react';
import { crearMovimiento, editarMovimiento } from '../services/api';

export default function FormularioMovimiento({ movimiento, categorias, onCerrar }) {
  const esEdicion = !!movimiento;

  const [form, setForm] = useState({
    descripcion: movimiento?.descripcion || '',
    cantidad: movimiento?.cantidad || '',
    tipo: movimiento?.tipo || 'GASTO',
    fecha: movimiento?.fecha || new Date().toISOString().split('T')[0],
    metodoPago: movimiento?.metodoPago || 'EFECTIVO',
    categoriaId: movimiento?.categoriaId || '',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const categoriasFiltradas = categorias.filter(c => c.tipo === form.tipo);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
      // Si cambia el tipo, limpiamos la categoría
      ...(name === 'tipo' ? { categoriaId: '' } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      const datos = {
        ...form,
        cantidad: parseFloat(form.cantidad),
        categoriaId: form.categoriaId ? parseInt(form.categoriaId) : null,
      };
      if (esEdicion) {
        await editarMovimiento(movimiento.id, datos);
      } else {
        await crearMovimiento(datos);
      }
      onCerrar();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <div className="modal">
        <div className="modal-header">
          <h3>{esEdicion ? 'Editar movimiento' : 'Nuevo movimiento'}</h3>
          <button className="btn-close" onClick={onCerrar}>×</button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>Tipo *</label>
              <select name="tipo" value={form.tipo} onChange={handleChange} required>
                <option value="GASTO">Gasto</option>
                <option value="INGRESO">Ingreso</option>
              </select>
            </div>
            <div className="form-group">
              <label>Cantidad (€) *</label>
              <input
                type="number"
                name="cantidad"
                value={form.cantidad}
                onChange={handleChange}
                step="0.01"
                min="0.01"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Descripción</label>
            <input
              type="text"
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Ej: Supermercado, Nómina..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fecha *</label>
              <input
                type="date"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Método de pago</label>
              <select name="metodoPago" value={form.metodoPago} onChange={handleChange}>
                <option value="EFECTIVO">Efectivo</option>
                <option value="TARJETA">Tarjeta</option>
                <option value="TRANSFERENCIA">Transferencia</option>
                <option value="OTRO">Otro</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Categoría</label>
            <select name="categoriaId" value={form.categoriaId} onChange={handleChange}>
              <option value="">Sin categoría</option>
              {categoriasFiltradas.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-outline" onClick={onCerrar}>Cancelar</button>
            <button type="submit" className="btn-primary" disabled={cargando}>
              {cargando ? 'Guardando...' : (esEdicion ? 'Guardar cambios' : 'Añadir')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
