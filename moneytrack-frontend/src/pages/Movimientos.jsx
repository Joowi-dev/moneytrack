import { useEffect, useState } from 'react';
import { getMovimientos, eliminarMovimiento, getCategorias } from '../services/api';
import Layout from '../components/Layout';
import FormularioMovimiento from '../components/FormularioMovimiento';

export default function Movimientos() {
  const [movimientos, setMovimientos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtros, setFiltros] = useState({ tipo: '', categoriaId: '', desde: '', hasta: '' });
  const [mostrarForm, setMostrarForm] = useState(false);
  const [movimientoEditar, setMovimientoEditar] = useState(null);
  const [cargando, setCargando] = useState(true);

  const cargar = async () => {
    setCargando(true);
    try {
      const params = {};
      if (filtros.tipo) params.tipo = filtros.tipo;
      if (filtros.categoriaId) params.categoriaId = filtros.categoriaId;
      if (filtros.desde) params.desde = filtros.desde;
      if (filtros.hasta) params.hasta = filtros.hasta;

      const [movRes, catRes] = await Promise.all([
        getMovimientos(params),
        getCategorias(),
      ]);
      setMovimientos(movRes.data);
      setCategorias(catRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const handleFiltrar = (e) => {
    e.preventDefault();
    cargar();
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Seguro que quieres eliminar este movimiento?')) return;
    try {
      await eliminarMovimiento(id);
      cargar();
    } catch (err) {
      alert('Error al eliminar');
    }
  };

  const handleEditar = (mov) => {
    setMovimientoEditar(mov);
    setMostrarForm(true);
  };

  const handleCerrarForm = () => {
    setMostrarForm(false);
    setMovimientoEditar(null);
    cargar();
  };

  return (
    <Layout>
      <div className="page-header">
        <h2>Movimientos</h2>
        <button className="btn-primary" onClick={() => { setMovimientoEditar(null); setMostrarForm(true); }}>
          + Añadir movimiento
        </button>
      </div>

      {/* Filtros */}
      <form className="filtros-form" onSubmit={handleFiltrar}>
        <select value={filtros.tipo} onChange={e => setFiltros({ ...filtros, tipo: e.target.value })}>
          <option value="">Todos los tipos</option>
          <option value="INGRESO">Ingresos</option>
          <option value="GASTO">Gastos</option>
        </select>

        <select value={filtros.categoriaId} onChange={e => setFiltros({ ...filtros, categoriaId: e.target.value })}>
          <option value="">Todas las categorías</option>
          {categorias.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>

        <input type="date" value={filtros.desde} onChange={e => setFiltros({ ...filtros, desde: e.target.value })} />
        <input type="date" value={filtros.hasta} onChange={e => setFiltros({ ...filtros, hasta: e.target.value })} />

        <button type="submit" className="btn-secondary">Filtrar</button>
        <button type="button" className="btn-outline" onClick={() => {
          setFiltros({ tipo: '', categoriaId: '', desde: '', hasta: '' });
          setTimeout(cargar, 100);
        }}>
          Limpiar
        </button>
      </form>

      {cargando ? (
        <div className="loading">Cargando...</div>
      ) : movimientos.length === 0 ? (
        <p className="empty-msg">No hay movimientos que mostrar.</p>
      ) : (
        <table className="tabla">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Descripción</th>
              <th>Categoría</th>
              <th>Método pago</th>
              <th>Tipo</th>
              <th>Cantidad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((m) => (
              <tr key={m.id}>
                <td>{m.fecha}</td>
                <td>{m.descripcion || '—'}</td>
                <td>{m.categoriaNombre || '—'}</td>
                <td>{m.metodoPago || '—'}</td>
                <td>
                  <span className={`badge ${m.tipo === 'INGRESO' ? 'badge-green' : 'badge-red'}`}>
                    {m.tipo}
                  </span>
                </td>
                <td className={m.tipo === 'INGRESO' ? 'text-green' : 'text-red'}>
                  {m.tipo === 'INGRESO' ? '+' : '-'}{m.cantidad?.toFixed(2)} €
                </td>
                <td>
                  <button className="btn-icon" onClick={() => handleEditar(m)} title="Editar">✏️</button>
                  <button className="btn-icon" onClick={() => handleEliminar(m.id)} title="Eliminar">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mostrarForm && (
        <FormularioMovimiento
          movimiento={movimientoEditar}
          categorias={categorias}
          onCerrar={handleCerrarForm}
        />
      )}
    </Layout>
  );
}
