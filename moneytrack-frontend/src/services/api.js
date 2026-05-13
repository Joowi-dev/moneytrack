import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Añadir el token JWT automáticamente en cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si el backend devuelve 401, limpiamos sesión y redirigimos al login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ---- Usuarios ----
export const registrar = (datos) => api.post('/usuarios/registro', datos);
export const login = (datos) => api.post('/usuarios/login', datos);

// ---- Movimientos ----
export const getMovimientos = (filtros = {}) => api.get('/movimientos', { params: filtros });
export const crearMovimiento = (datos) => api.post('/movimientos', datos);
export const editarMovimiento = (id, datos) => api.put(`/movimientos/${id}`, datos);
export const eliminarMovimiento = (id) => api.delete(`/movimientos/${id}`);

// ---- Categorías ----
export const getCategorias = (tipo = null) =>
  api.get('/categorias', { params: tipo ? { tipo } : {} });
export const crearCategoria = (datos) => api.post('/categorias', datos);
export const editarCategoria = (id, datos) => api.put(`/categorias/${id}`, datos);
export const eliminarCategoria = (id) => api.delete(`/categorias/${id}`);

// ---- Presupuestos ----
export const getPresupuestos = () => api.get('/presupuestos');
export const crearPresupuesto = (datos) => api.post('/presupuestos', datos);
export const getResumenMes = (mes, anio) =>
  api.get('/presupuestos/resumen', { params: { mes, anio } });

// ---- Estadísticas ----
export const getGastosPorCategoria = () => api.get('/estadisticas/por-categoria');
export const getEvolucionMensual = () => api.get('/estadisticas/evolucion');
