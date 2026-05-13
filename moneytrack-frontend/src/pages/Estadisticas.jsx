import { useEffect, useState } from 'react';
import { getGastosPorCategoria, getEvolucionMensual } from '../services/api';
import Layout from '../components/Layout';

const MESES = ['', 'Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

export default function Estadisticas() {
  const [gastosCat, setGastosCat] = useState([]);
  const [evolucion, setEvolucion] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const [catRes, evoRes] = await Promise.all([
          getGastosPorCategoria(),
          getEvolucionMensual(),
        ]);
        setGastosCat(catRes.data);
        setEvolucion(evoRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  if (cargando) return <Layout><div className="loading">Cargando...</div></Layout>;

  // Calcular el total para los porcentajes de la barra
  const totalGastos = gastosCat.reduce((sum, item) => sum + parseFloat(item.total), 0);

  // Agrupar evolución por mes/año para mostrar ingresos vs gastos
  const mesesUnicos = [...new Set(evolucion.map(e => `${e.mes}-${e.anio}`))];
  const evolucionAgrupada = mesesUnicos.map(key => {
    const [mes, anio] = key.split('-');
    const ingreso = evolucion.find(e => e.mes == mes && e.anio == anio && e.tipo === 'INGRESO');
    const gasto = evolucion.find(e => e.mes == mes && e.anio == anio && e.tipo === 'GASTO');
    return {
      label: `${MESES[parseInt(mes)]} ${anio}`,
      ingresos: ingreso ? parseFloat(ingreso.total) : 0,
      gastos: gasto ? parseFloat(gasto.total) : 0,
    };
  });

  const categoriaTop = gastosCat[0];

  return (
    <Layout>
      <div className="page-header">
        <h2>Estadísticas</h2>
      </div>

      {/* Categoría con más gasto */}
      {categoriaTop && (
        <div className="alert alert-info">
          La categoría en la que más has gastado es <strong>{categoriaTop.categoria}</strong> con <strong>{parseFloat(categoriaTop.total).toFixed(2)} €</strong>
        </div>
      )}

      <div className="estadisticas-grid">
        {/* Gastos por categoría */}
        <div className="section">
          <h3>Gastos por categoría</h3>
          {gastosCat.length === 0 ? (
            <p className="empty-msg">Sin datos de gastos.</p>
          ) : (
            <div className="categoria-barras">
              {gastosCat.map((item, idx) => {
                const pct = totalGastos > 0 ? (parseFloat(item.total) / totalGastos * 100).toFixed(1) : 0;
                return (
                  <div key={idx} className="barra-item">
                    <div className="barra-label">
                      <span>{item.categoria}</span>
                      <span>{parseFloat(item.total).toFixed(2)} € ({pct}%)</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill progress-orange" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Evolución mensual */}
        <div className="section">
          <h3>Ingresos vs Gastos por mes</h3>
          {evolucionAgrupada.length === 0 ? (
            <p className="empty-msg">Sin datos de evolución.</p>
          ) : (
            <table className="tabla">
              <thead>
                <tr>
                  <th>Mes</th>
                  <th className="text-green">Ingresos</th>
                  <th className="text-red">Gastos</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {evolucionAgrupada.map((e, idx) => {
                  const balance = e.ingresos - e.gastos;
                  return (
                    <tr key={idx}>
                      <td>{e.label}</td>
                      <td className="text-green">+{e.ingresos.toFixed(2)} €</td>
                      <td className="text-red">-{e.gastos.toFixed(2)} €</td>
                      <td className={balance >= 0 ? 'text-green' : 'text-red'}>
                        {balance.toFixed(2)} €
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Layout>
  );
}
