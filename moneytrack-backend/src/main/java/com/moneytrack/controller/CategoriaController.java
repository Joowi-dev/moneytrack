package com.moneytrack.controller;

import com.moneytrack.dto.CategoriaRequest;
import com.moneytrack.model.Categoria;
import com.moneytrack.model.TipoMovimiento;
import com.moneytrack.service.CategoriaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    private final CategoriaService categoriaService;

    public CategoriaController(CategoriaService categoriaService) {
        this.categoriaService = categoriaService;
    }

    // Extraemos el usuarioId del token JWT (guardado en credentials del contexto)
    private Long getUsuarioId(Authentication auth) {
        return (Long) auth.getCredentials();
    }

    @GetMapping
    public ResponseEntity<List<Categoria>> listar(
            @RequestParam(required = false) TipoMovimiento tipo,
            Authentication auth) {
        Long usuarioId = getUsuarioId(auth);
        if (tipo != null) {
            return ResponseEntity.ok(categoriaService.listarPorTipo(usuarioId, tipo));
        }
        return ResponseEntity.ok(categoriaService.listar(usuarioId));
    }

    @PostMapping
    public ResponseEntity<?> crear(@Valid @RequestBody CategoriaRequest request, Authentication auth) {
        try {
            Categoria categoria = categoriaService.crear(getUsuarioId(auth), request);
            return ResponseEntity.status(HttpStatus.CREATED).body(categoria);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> editar(@PathVariable Long id,
                                    @Valid @RequestBody CategoriaRequest request,
                                    Authentication auth) {
        try {
            Categoria categoria = categoriaService.editar(getUsuarioId(auth), id, request);
            return ResponseEntity.ok(categoria);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id, Authentication auth) {
        try {
            categoriaService.eliminar(getUsuarioId(auth), id);
            return ResponseEntity.ok(Map.of("mensaje", "Categoría eliminada correctamente"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
