package com.moneytrack.repository;

import com.moneytrack.model.Movimiento;
import com.moneytrack.model.TipoMovimiento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface MovimientoRepository extends JpaRepository<Movimiento, Long> {

    List<Movimiento> findByUsuarioIdOrderByFechaDesc(Long usuarioId);

    List<Movimiento> findByUsuarioIdAndTipoOrderByFechaDesc(Long usuarioId, TipoMovimiento tipo);

    List<Movimiento> findByUsuarioIdAndCategoriaIdOrderByFechaDesc(Long usuarioId, Long categoriaId);

    List<Movimiento> findByUsuarioIdAndFechaBetweenOrderByFechaDesc(Long usuarioId, LocalDate desde, LocalDate hasta);

    // Suma de cantidades por tipo y rango de fechas (para el resumen mensual)
    @Query("SELECT COALESCE(SUM(m.cantidad), 0) FROM Movimiento m " +
           "WHERE m.usuario.id = :usuarioId AND m.tipo = :tipo " +
           "AND m.fecha BETWEEN :desde AND :hasta")
    BigDecimal sumarPorTipoYFecha(@Param("usuarioId") Long usuarioId,
                                  @Param("tipo") TipoMovimiento tipo,
                                  @Param("desde") LocalDate desde,
                                  @Param("hasta") LocalDate hasta);

    // Gastos agrupados por categoría para estadísticas
    @Query("SELECT m.categoria.nombre, SUM(m.cantidad) FROM Movimiento m " +
           "WHERE m.usuario.id = :usuarioId AND m.tipo = 'GASTO' " +
           "AND m.categoria IS NOT NULL " +
           "GROUP BY m.categoria.nombre ORDER BY SUM(m.cantidad) DESC")
    List<Object[]> gastosPorCategoria(@Param("usuarioId") Long usuarioId);

    // Ingresos y gastos agrupados por mes y año
    @Query("SELECT MONTH(m.fecha), YEAR(m.fecha), m.tipo, SUM(m.cantidad) " +
           "FROM Movimiento m WHERE m.usuario.id = :usuarioId " +
           "GROUP BY YEAR(m.fecha), MONTH(m.fecha), m.tipo " +
           "ORDER BY YEAR(m.fecha), MONTH(m.fecha)")
    List<Object[]> evolucionMensual(@Param("usuarioId") Long usuarioId);

    // Últimos N movimientos del usuario
    @Query("SELECT m FROM Movimiento m WHERE m.usuario.id = :usuarioId ORDER BY m.fecha DESC LIMIT :limite")
    List<Movimiento> findUltimosMovimientos(@Param("usuarioId") Long usuarioId, @Param("limite") int limite);
}
