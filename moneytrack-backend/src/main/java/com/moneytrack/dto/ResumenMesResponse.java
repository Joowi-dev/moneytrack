package com.moneytrack.dto;

import java.math.BigDecimal;

public class ResumenMesResponse {

    private BigDecimal totalIngresos;
    private BigDecimal totalGastos;
    private BigDecimal balance;
    private BigDecimal limitePresupuesto;
    private BigDecimal gastoPresupuesto;
    private BigDecimal presupuestoRestante;
    private boolean presupuestoSuperado;
    private Double porcentajeUsado;

    public ResumenMesResponse() {}

    public BigDecimal getTotalIngresos() { return totalIngresos; }
    public void setTotalIngresos(BigDecimal totalIngresos) { this.totalIngresos = totalIngresos; }

    public BigDecimal getTotalGastos() { return totalGastos; }
    public void setTotalGastos(BigDecimal totalGastos) { this.totalGastos = totalGastos; }

    public BigDecimal getBalance() { return balance; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }

    public BigDecimal getLimitePresupuesto() { return limitePresupuesto; }
    public void setLimitePresupuesto(BigDecimal limitePresupuesto) { this.limitePresupuesto = limitePresupuesto; }

    public BigDecimal getGastoPresupuesto() { return gastoPresupuesto; }
    public void setGastoPresupuesto(BigDecimal gastoPresupuesto) { this.gastoPresupuesto = gastoPresupuesto; }

    public BigDecimal getPresupuestoRestante() { return presupuestoRestante; }
    public void setPresupuestoRestante(BigDecimal presupuestoRestante) { this.presupuestoRestante = presupuestoRestante; }

    public boolean isPresupuestoSuperado() { return presupuestoSuperado; }
    public void setPresupuestoSuperado(boolean presupuestoSuperado) { this.presupuestoSuperado = presupuestoSuperado; }

    public Double getPorcentajeUsado() { return porcentajeUsado; }
    public void setPorcentajeUsado(Double porcentajeUsado) { this.porcentajeUsado = porcentajeUsado; }
}
