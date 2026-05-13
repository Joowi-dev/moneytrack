package com.moneytrack.service;

import com.moneytrack.dto.PresupuestoRequest;
import com.moneytrack.dto.ResumenMesResponse;
import com.moneytrack.model.Presupuesto;
import com.moneytrack.model.TipoMovimiento;
import com.moneytrack.model.Usuario;
import com.moneytrack.repository.MovimientoRepository;
import com.moneytrack.repository.PresupuestoRepository;
import com.moneytrack.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class PresupuestoService {

    private final PresupuestoRepository presupuestoRepository;
    private final MovimientoRepository movimientoRepository;
    private final UsuarioRepository usuarioRepository;

    public PresupuestoService(PresupuestoRepository presupuestoRepository,
                               MovimientoRepository movimientoRepository,
                               UsuarioRepository usuarioRepository) {
        this.presupuestoRepository = presupuestoRepository;
        this.movimientoRepository = movimientoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public List<Presupuesto> listar(Long usuarioId) {
        return presupuestoRepository.findByUsuarioIdOrderByAnioDescMesDesc(usuarioId);
    }

    public Presupuesto crear(Long usuarioId, PresupuestoRequest request) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // Verificamos que no exista ya un presupuesto para ese mes y año
        if (presupuestoRepository.findByUsuarioIdAndMesAndAnio(usuarioId, request.getMes(), request.getAnio()).isPresent()) {
            throw new RuntimeException("Ya existe un presupuesto para ese mes y año");
        }

        Presupuesto presupuesto = new Presupuesto();
        presupuesto.setMes(request.getMes());
        presupuesto.setAnio(request.getAnio());
        presupuesto.setLimite(request.getLimite());
        presupuesto.setUsuario(usuario);

        return presupuestoRepository.save(presupuesto);
    }

    public ResumenMesResponse obtenerResumenMes(Long usuarioId, int mes, int anio) {
        LocalDate desde = LocalDate.of(anio, mes, 1);
        LocalDate hasta = desde.withDayOfMonth(desde.lengthOfMonth());

        BigDecimal totalIngresos = movimientoRepository.sumarPorTipoYFecha(
                usuarioId, TipoMovimiento.INGRESO, desde, hasta);
        BigDecimal totalGastos = movimientoRepository.sumarPorTipoYFecha(
                usuarioId, TipoMovimiento.GASTO, desde, hasta);
        BigDecimal balance = totalIngresos.subtract(totalGastos);

        ResumenMesResponse resumen = new ResumenMesResponse();
        resumen.setTotalIngresos(totalIngresos);
        resumen.setTotalGastos(totalGastos);
        resumen.setBalance(balance);

        // Datos del presupuesto si existe
        Optional<Presupuesto> optPresupuesto =
                presupuestoRepository.findByUsuarioIdAndMesAndAnio(usuarioId, mes, anio);

        if (optPresupuesto.isPresent()) {
            BigDecimal limite = optPresupuesto.get().getLimite();
            BigDecimal restante = limite.subtract(totalGastos);
            double porcentaje = totalGastos.divide(limite, 4, RoundingMode.HALF_UP)
                    .multiply(BigDecimal.valueOf(100)).doubleValue();

            resumen.setLimitePresupuesto(limite);
            resumen.setGastoPresupuesto(totalGastos);
            resumen.setPresupuestoRestante(restante);
            resumen.setPresupuestoSuperado(totalGastos.compareTo(limite) > 0);
            resumen.setPorcentajeUsado(porcentaje);
        }

        return resumen;
    }
}
