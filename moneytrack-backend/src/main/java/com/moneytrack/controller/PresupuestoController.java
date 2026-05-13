package com.moneytrack.controller;

import com.moneytrack.dto.PresupuestoRequest;
import com.moneytrack.dto.ResumenMesResponse;
import com.moneytrack.model.Presupuesto;
import com.moneytrack.service.PresupuestoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/presupuestos")
public class PresupuestoController {

    private final PresupuestoService presupuestoService;

    public PresupuestoController(PresupuestoService presupuestoService) {
        this.presupuestoService = presupuestoService;
    }

    private Long getUsuarioId(Authentication auth) {
        return (Long) auth.getCredentials();
    }

    @GetMapping
    public ResponseEntity<List<Presupuesto>> listar(Authentication auth) {
        return ResponseEntity.ok(presupuestoService.listar(getUsuarioId(auth)));
    }

    @PostMapping
    public ResponseEntity<?> crear(@Valid @RequestBody PresupuestoRequest request, Authentication auth) {
        try {
            Presupuesto presupuesto = presupuestoService.crear(getUsuarioId(auth), request);
            return ResponseEntity.status(HttpStatus.CREATED).body(presupuesto);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/resumen")
    public ResponseEntity<ResumenMesResponse> resumenMes(
            @RequestParam(defaultValue = "0") int mes,
            @RequestParam(defaultValue = "0") int anio,
            Authentication auth) {

        // Si no se pasa mes/año, usamos el mes actual
        LocalDate hoy = LocalDate.now();
        int mesConsulta = mes > 0 ? mes : hoy.getMonthValue();
        int anioConsulta = anio > 0 ? anio : hoy.getYear();

        return ResponseEntity.ok(presupuestoService.obtenerResumenMes(
                getUsuarioId(auth), mesConsulta, anioConsulta));
    }
}
