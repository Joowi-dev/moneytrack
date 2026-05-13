import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getResumenMes, getMovimientos } from '../services/api';
import Layout from '../components/Layout';

const MESES = ['', 'Enero','Febrero','Marzo','Abril','Mayo','Junio',
               'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function Dashboard() {
  const hoy = new Date();
  const [resumen, setResumen] = useState(null);
  const [ultimos, setUltimos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const [resRes, movRes] = await Promise.all([
          getResumenMes(hoy.getMonth() + 1, hoy.getFullYear()),
          getMovimientos(),
        ]);
        setResumen(resRes.data);
        setUltimos(movRes.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  if (cargando) return <Layout><div className="loading">Cargando...</div></Layout>;

  const porcentaje = resumen?.porcentajeUsado
    ? Math.min(resumen.porcentajeUsado, 100).toFixed(1)
    : null;

  return (
    <Layout>
      <div className="page-header">
        <h2>Dashboard</h2>
        <span className="subtitle">{MESES[hoy.getMonth() + 1]} {hoy.getFullYear()}</span>
      </div>

      {/* Tarjetas de resumen */}
      <div className="cards-grid">
        <div className="card card-green">
          <div className="card-label">Ingresos del mes</div>
          <div className="card-value">+{resumen?.totalIngresos?.toFixed(2)} €</div>
        </div>
        <div className="card card-red">
          <div className="card-label">Gastos del mes</div>
          <div className="card-value">-{resumen?.totalGastos?.toFixed(2)} €</div>
        </div>
        <div className={`card ${resumen?.balance >= 0 ? 'card-blue' : 'card-orange'}`}>
          <div className="card-label">Balance</div>
          <div className="card-value">{resumen?.balance?.toFixed(2)} €</div>
        </div>
      </div>

      {/* Barra de presupuesto */}
      {resumen?.limitePresupuesto && (
        <div className="presupuesto-card">
          <div className="presupuesto-header">
            <span>Presupuesto mensual</span>
            <span className={resumen.presupuestoSuperado ? 'text-red' : 'text-green'}>
              {resumen.presupuestoSuperado ? '⚠️ Presupuesto superado' : `Quedan ${resumen.presupuestoRestante?.toFixed(2)} €`}
            </span>
          </div>
          <div className="progress-bar">
            <div
              className={`progress-fill ${resumen.presupuestoSuperado ? 'progress-red' : 'progress-green'}`}
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          <div className="presupuesto-info">
            <span>{resumen.totalGastos?.toFixed(2)} € gastados</span>
            <span>{porcentaje}% del límite ({resumen.limitePresupuesto?.toFixed(2)} €)</span>
          </div>
        </div>
      )}

      {/* Últimos movimientos */}
      <div className="section">
        <div className="section-header">
          <h3>Últimos movimientos</h3>
          <Link to="/movimientos" className="link-ver-todos">Ver todos →</Link>
        </div>
        {ultimos.length === 0 ? (
          <p className="empty-msg">No hay movimientos aún. <Link to="/movimientos">Añade uno</Link></p>
        ) : (
          <table className="tabla">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Descripción</th>
                <th>Categoría</th>
                <th>Método</th>
                <th>Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {ultimos.map((m) => (
                <tr key={m.id}>
                  <td>{m.fecha}</td>
                  <td>{m.descripcion || '—'}</td>
                  <td>{m.categoriaNombre || '—'}</td>
                  <td>{m.metodoPago || '—'}</td>
                  <td className={m.tipo === 'INGRESO' ? 'text-green' : 'text-red'}>
                    {m.tipo === 'INGRESO' ? '+' : '-'}{m.cantidad?.toFixed(2)} €
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}
