package com.moneytrack.service;

import com.moneytrack.dto.MovimientoRequest;
import com.moneytrack.dto.MovimientoResponse;
import com.moneytrack.model.*;
import com.moneytrack.repository.CategoriaRepository;
import com.moneytrack.repository.MovimientoRepository;
import com.moneytrack.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MovimientoService {

    private final MovimientoRepository movimientoRepository;
    private final UsuarioRepository usuarioRepository;
    private final CategoriaRepository categoriaRepository;

    public MovimientoService(MovimientoRepository movimientoRepository,
                              UsuarioRepository usuarioRepository,
                              CategoriaRepository categoriaRepository) {
        this.movimientoRepository = movimientoRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
    }

    public List<MovimientoResponse> listar(Long usuarioId, TipoMovimiento tipo,
                                            Long categoriaId, LocalDate desde, LocalDate hasta) {
        List<Movimiento> movimientos;

        if (desde != null && hasta != null) {
            movimientos = movimientoRepository.findByUsuarioIdAndFechaBetweenOrderByFechaDesc(usuarioId, desde, hasta);
        } else if (tipo != null) {
            movimientos = movimientoRepository.findByUsuarioIdAndTipoOrderByFechaDesc(usuarioId, tipo);
        } else if (categoriaId != null) {
            movimientos = movimientoRepository.findByUsuarioIdAndCategoriaIdOrderByFechaDesc(usuarioId, categoriaId);
        } else {
            movimientos = movimientoRepository.findByUsuarioIdOrderByFechaDesc(usuarioId);
        }

        return movimientos.stream()
                .map(MovimientoResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public MovimientoResponse crear(Long usuarioId, MovimientoRequest request) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Movimiento movimiento = new Movimiento();
        movimiento.setDescripcion(request.getDescripcion());
        movimiento.setCantidad(request.getCantidad());
        movimiento.setTipo(request.getTipo());
        movimiento.setFecha(request.getFecha());
        movimiento.setMetodoPago(request.getMetodoPago());
        movimiento.setUsuario(usuario);

        if (request.getCategoriaId() != null) {
            Categoria categoria = categoriaRepository.findById(request.getCategoriaId())
                    .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
            movimiento.setCategoria(categoria);
        }

        return MovimientoResponse.fromEntity(movimientoRepository.save(movimiento));
    }

    public MovimientoResponse editar(Long usuarioId, Long movimientoId, MovimientoRequest request) {
        Movimiento movimiento = movimientoRepository.findById(movimientoId)
                .orElseThrow(() -> new RuntimeException("Movimiento no encontrado"));

        if (!movimiento.getUsuario().getId().equals(usuarioId)) {
            throw new RuntimeException("No tienes permiso para editar este movimiento");
        }

        movimiento.setDescripcion(request.getDescripcion());
        movimiento.setCantidad(request.getCantidad());
        movimiento.setTipo(request.getTipo());
        movimiento.setFecha(request.getFecha());
        movimiento.setMetodoPago(request.getMetodoPago());

        if (request.getCategoriaId() != null) {
            Categoria categoria = categoriaRepository.findById(request.getCategoriaId())
                    .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
            movimiento.setCategoria(categoria);
        } else {
            movimiento.setCategoria(null);
        }

        return MovimientoResponse.fromEntity(movimientoRepository.save(movimiento));
    }

    public void eliminar(Long usuarioId, Long movimientoId) {
        Movimiento movimiento = movimientoRepository.findById(movimientoId)
                .orElseThrow(() -> new RuntimeException("Movimiento no encontrado"));

        if (!movimiento.getUsuario().getId().equals(usuarioId)) {
            throw new RuntimeException("No tienes permiso para eliminar este movimiento");
        }

        movimientoRepository.delete(movimiento);
    }

    public List<MovimientoResponse> obtenerUltimos(Long usuarioId, int cantidad) {
        return movimientoRepository.findUltimosMovimientos(usuarioId, cantidad)
                .stream()
                .map(MovimientoResponse::fromEntity)
                .collect(Collectors.toList());
    }
}
