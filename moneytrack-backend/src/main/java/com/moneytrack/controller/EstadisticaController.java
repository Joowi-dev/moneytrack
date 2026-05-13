package com.moneytrack.controller;

import com.moneytrack.service.EstadisticaService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/estadisticas")
public class EstadisticaController {

    private final EstadisticaService estadisticaService;

    public EstadisticaController(EstadisticaService estadisticaService) {
        this.estadisticaService = estadisticaService;
    }

    private Long getUsuarioId(Authentication auth) {
        return (Long) auth.getCredentials();
    }

    @GetMapping("/por-categoria")
    public ResponseEntity<List<Map<String, Object>>> gastosPorCategoria(Authentication auth) {
        return ResponseEntity.ok(estadisticaService.gastosPorCategoria(getUsuarioId(auth)));
    }

    @GetMapping("/evolucion")
    public ResponseEntity<List<Map<String, Object>>> evolucionMensual(Authentication auth) {
        return ResponseEntity.ok(estadisticaService.evolucionMensual(getUsuarioId(auth)));
    }
}
