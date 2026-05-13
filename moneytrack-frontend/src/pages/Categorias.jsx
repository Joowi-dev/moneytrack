import { useEffect, useState } from 'react';
import { getCategorias, crearCategoria, editarCategoria, eliminarCategoria } from '../services/api';
import Layout from '../components/Layout';

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({ nombre: '', tipo: 'GASTO' });
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  const cargar = async () => {
    try {
      const res = await getCategorias();
      setCategorias(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editando) {
        await editarCategoria(editando.id, form);
        setEditando(null);
      } else {
        await crearCategoria(form);
      }
      setForm({ nombre: '', tipo: 'GASTO' });
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar');
    }
  };

  const handleEditar = (cat) => {
    setEditando(cat);
    setForm({ nombre: cat.nombre, tipo: cat.tipo });
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar esta categoría? Los movimientos asociados quedarán sin categoría.')) return;
    try {
      await eliminarCategoria(id);
      cargar();
    } catch (err) {
      alert('Error al eliminar');
    }
  };

  const cancelarEdicion = () => {
    setEditando(null);
    setForm({ nombre: '', tipo: 'GASTO' });
  };

  const ingresos = categorias.filter(c => c.tipo === 'INGRESO');
  const gastos = categorias.filter(c => c.tipo === 'GASTO');

  return (
    <Layout>
      <div className="page-header">
        <h2>Categorías</h2>
      </div>

      {/* Formulario */}
      <div className="card-form">
        <h3>{editando ? 'Editar categoría' : 'Nueva categoría'}</h3>
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="inline-form">
          <input
            type="text"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            placeholder="Nombre de la categoría"
            required
          />
          <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
            <option value="GASTO">Gasto</option>
            <option value="INGRESO">Ingreso</option>
          </select>
          <button type="submit" className="btn-primary">
            {editando ? 'Guardar' : 'Añadir'}
          </button>
          {editando && (
            <button type="button" className="btn-outline" onClick={cancelarEdicion}>Cancelar</button>
          )}
        </form>
      </div>

      {cargando ? <div className="loading">Cargando...</div> : (
        <div className="categorias-grid">
          {/* Categorías de Gasto */}
          <div className="categoria-grupo">
            <h3 className="grupo-titulo grupo-gasto">Gastos</h3>
            {gastos.length === 0 ? (
              <p className="empty-msg">Sin categorías de gasto</p>
            ) : (
              <ul className="categoria-lista">
                {gastos.map(c => (
                  <li key={c.id} className="categoria-item">
                    <span>{c.nombre}</span>
                    <div>
                      <button className="btn-icon" onClick={() => handleEditar(c)}>✏️</button>
                      <button className="btn-icon" onClick={() => handleEliminar(c.id)}>🗑️</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Categorías de Ingreso */}
          <div className="categoria-grupo">
            <h3 className="grupo-titulo grupo-ingreso">Ingresos</h3>
            {ingresos.length === 0 ? (
              <p className="empty-msg">Sin categorías de ingreso</p>
            ) : (
              <ul className="categoria-lista">
                {ingresos.map(c => (
                  <li key={c.id} className="categoria-item">
                    <span>{c.nombre}</span>
                    <div>
                      <button className="btn-icon" onClick={() => handleEditar(c)}>✏️</button>
                      <button className="btn-icon" onClick={() => handleEliminar(c.id)}>🗑️</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}
