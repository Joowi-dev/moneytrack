package com.moneytrack.controller;

import com.moneytrack.dto.MovimientoRequest;
import com.moneytrack.dto.MovimientoResponse;
import com.moneytrack.model.TipoMovimiento;
import com.moneytrack.service.MovimientoService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/movimientos")
public class MovimientoController {

    private final MovimientoService movimientoService;

    public MovimientoController(MovimientoService movimientoService) {
        this.movimientoService = movimientoService;
    }

    private Long getUsuarioId(Authentication auth) {
        return (Long) auth.getCredentials();
    }

    @GetMapping
    public ResponseEntity<List<MovimientoResponse>> listar(
            @RequestParam(required = false) TipoMovimiento tipo,
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate desde,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate hasta,
            Authentication auth) {

        List<MovimientoResponse> movimientos = movimientoService.listar(
                getUsuarioId(auth), tipo, categoriaId, desde, hasta);
        return ResponseEntity.ok(movimientos);
    }

    @PostMapping
    public ResponseEntity<?> crear(@Valid @RequestBody MovimientoRequest request, Authentication auth) {
        try {
            MovimientoResponse movimiento = movimientoService.crear(getUsuarioId(auth), request);
            return ResponseEntity.status(HttpStatus.CREATED).body(movimiento);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> editar(@PathVariable Long id,
                                    @Valid @RequestBody MovimientoRequest request,
                                    Authentication auth) {
        try {
            MovimientoResponse movimiento = movimientoService.editar(getUsuarioId(auth), id, request);
            return ResponseEntity.ok(movimiento);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id, Authentication auth) {
        try {
            movimientoService.eliminar(getUsuarioId(auth), id);
            return ResponseEntity.ok(Map.of("mensaje", "Movimiento eliminado correctamente"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
