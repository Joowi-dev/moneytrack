package com.moneytrack.dto;

import com.moneytrack.model.MetodoPago;
import com.moneytrack.model.Movimiento;
import com.moneytrack.model.TipoMovimiento;

import java.math.BigDecimal;
import java.time.LocalDate;

public class MovimientoResponse {

    private Long id;
    private String descripcion;
    private BigDecimal cantidad;
    private TipoMovimiento tipo;
    private LocalDate fecha;
    private MetodoPago metodoPago;
    private Long categoriaId;
    private String categoriaNombre;

    public static MovimientoResponse fromEntity(Movimiento m) {
        MovimientoResponse dto = new MovimientoResponse();
        dto.setId(m.getId());
        dto.setDescripcion(m.getDescripcion());
        dto.setCantidad(m.getCantidad());
        dto.setTipo(m.getTipo());
        dto.setFecha(m.getFecha());
        dto.setMetodoPago(m.getMetodoPago());
        if (m.getCategoria() != null) {
            dto.setCategoriaId(m.getCategoria().getId());
            dto.setCategoriaNombre(m.getCategoria().getNombre());
        }
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public BigDecimal getCantidad() { return cantidad; }
    public void setCantidad(BigDecimal cantidad) { this.cantidad = cantidad; }

    public TipoMovimiento getTipo() { return tipo; }
    public void setTipo(TipoMovimiento tipo) { this.tipo = tipo; }

    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }

    public MetodoPago getMetodoPago() { return metodoPago; }
    public void setMetodoPago(MetodoPago metodoPago) { this.metodoPago = metodoPago; }

    public Long getCategoriaId() { return categoriaId; }
    public void setCategoriaId(Long categoriaId) { this.categoriaId = categoriaId; }

    public String getCategoriaNombre() { return categoriaNombre; }
    public void setCategoriaNombre(String categoriaNombre) { this.categoriaNombre = categoriaNombre; }
}
