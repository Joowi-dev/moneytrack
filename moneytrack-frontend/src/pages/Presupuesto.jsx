import { useEffect, useState } from 'react';
import { getPresupuestos, crearPresupuesto, getResumenMes } from '../services/api';
import Layout from '../components/Layout';

const MESES = ['', 'Enero','Febrero','Marzo','Abril','Mayo','Junio',
               'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function Presupuesto() {
  const hoy = new Date();
  const [presupuestos, setPresupuestos] = useState([]);
  const [resumen, setResumen] = useState(null);
  const [mesSel, setMesSel] = useState(hoy.getMonth() + 1);
  const [anioSel, setAnioSel] = useState(hoy.getFullYear());
  const [form, setForm] = useState({
    mes: hoy.getMonth() + 1,
    anio: hoy.getFullYear(),
    limite: '',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  const cargar = async () => {
    try {
      const [presRes, resRes] = await Promise.all([
        getPresupuestos(),
        getResumenMes(mesSel, anioSel),
      ]);
      setPresupuestos(presRes.data);
      setResumen(resRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, [mesSel, anioSel]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await crearPresupuesto({ ...form, mes: parseInt(form.mes), anio: parseInt(form.anio), limite: parseFloat(form.limite) });
      setForm({ mes: hoy.getMonth() + 1, anio: hoy.getFullYear(), limite: '' });
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear presupuesto');
    }
  };

  const porcentaje = resumen?.porcentajeUsado
    ? Math.min(resumen.porcentajeUsado, 100).toFixed(1)
    : 0;

  return (
    <Layout>
      <div className="page-header">
        <h2>Presupuesto</h2>
      </div>

      <div className="presupuesto-layout">
        {/* Selector de mes */}
        <div className="card-form">
          <h3>Consultar mes</h3>
          <div className="inline-form">
            <select value={mesSel} onChange={e => setMesSel(parseInt(e.target.value))}>
              {MESES.slice(1).map((m, i) => (
                <option key={i + 1} value={i + 1}>{m}</option>
              ))}
            </select>
            <input
              type="number"
              value={anioSel}
              onChange={e => setAnioSel(parseInt(e.target.value))}
              min="2020" max="2030"
              style={{ width: '90px' }}
            />
          </div>
        </div>

        {/* Resumen del mes seleccionado */}
        {!cargando && resumen && (
          <div className="presupuesto-resumen">
            <h3>{MESES[mesSel]} {anioSel}</h3>

            <div className="cards-grid">
              <div className="card card-green">
                <div className="card-label">Ingresos</div>
                <div className="card-value">{resumen.totalIngresos?.toFixed(2)} €</div>
              </div>
              <div className="card card-red">
                <div className="card-label">Gastos</div>
                <div className="card-value">{resumen.totalGastos?.toFixed(2)} €</div>
              </div>
              <div className="card card-blue">
                <div className="card-label">Balance</div>
                <div className="card-value">{resumen.balance?.toFixed(2)} €</div>
              </div>
            </div>

            {resumen.limitePresupuesto ? (
              <div className="presupuesto-card">
                <div className="presupuesto-header">
                  <span>Límite: {resumen.limitePresupuesto?.toFixed(2)} €</span>
                  <span className={resumen.presupuestoSuperado ? 'text-red' : 'text-green'}>
                    {resumen.presupuestoSuperado
                      ? '⚠️ Presupuesto SUPERADO'
                      : `Quedan ${resumen.presupuestoRestante?.toFixed(2)} €`}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${resumen.presupuestoSuperado ? 'progress-red' : 'progress-green'}`}
                    style={{ width: `${porcentaje}%` }}
                  />
                </div>
                <p className="presupuesto-info">
                  <span>{resumen.totalGastos?.toFixed(2)} € de {resumen.limitePresupuesto?.toFixed(2)} €</span>
                  <span>{porcentaje}% usado</span>
                </p>
              </div>
            ) : (
              <p className="empty-msg">Sin presupuesto definido para este mes.</p>
            )}
          </div>
        )}

        {/* Formulario nuevo presupuesto */}
        <div className="card-form">
          <h3>Nuevo presupuesto</h3>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="inline-form">
            <select value={form.mes} onChange={e => setForm({ ...form, mes: e.target.value })}>
              {MESES.slice(1).map((m, i) => (
                <option key={i + 1} value={i + 1}>{m}</option>
              ))}
            </select>
            <input
              type="number"
              value={form.anio}
              onChange={e => setForm({ ...form, anio: e.target.value })}
              min="2020" max="2030"
              style={{ width: '90px' }}
            />
            <input
              type="number"
              value={form.limite}
              onChange={e => setForm({ ...form, limite: e.target.value })}
              placeholder="Límite €"
              step="0.01"
              min="0.01"
              required
            />
            <button type="submit" className="btn-primary">Crear</button>
          </form>
        </div>

        {/* Historial de presupuestos */}
        <div className="section">
          <h3>Historial de presupuestos</h3>
          {presupuestos.length === 0 ? (
            <p className="empty-msg">No hay presupuestos creados.</p>
          ) : (
            <table className="tabla">
              <thead>
                <tr>
                  <th>Mes</th>
                  <th>Año</th>
                  <th>Límite</th>
                </tr>
              </thead>
              <tbody>
                {presupuestos.map(p => (
                  <tr key={p.id}>
                    <td>{MESES[p.mes]}</td>
                    <td>{p.anio}</td>
                    <td>{p.limite?.toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Layout>
  );
}
