package com.moneytrack.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public class PresupuestoRequest {

    @NotNull(message = "El mes es obligatorio")
    @Min(value = 1, message = "El mes debe estar entre 1 y 12")
    @Max(value = 12, message = "El mes debe estar entre 1 y 12")
    private Integer mes;

    @NotNull(message = "El año es obligatorio")
    private Integer anio;

    @NotNull(message = "El límite es obligatorio")
    @DecimalMin(value = "0.01", message = "El límite debe ser mayor que cero")
    private BigDecimal limite;

    public Integer getMes() { return mes; }
    public void setMes(Integer mes) { this.mes = mes; }

    public Integer getAnio() { return anio; }
    public void setAnio(Integer anio) { this.anio = anio; }

    public BigDecimal getLimite() { return limite; }
    public void setLimite(BigDecimal limite) { this.limite = limite; }
}
