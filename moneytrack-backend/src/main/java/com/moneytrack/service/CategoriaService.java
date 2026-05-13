package com.moneytrack.service;

import com.moneytrack.dto.CategoriaRequest;
import com.moneytrack.model.Categoria;
import com.moneytrack.model.TipoMovimiento;
import com.moneytrack.model.Usuario;
import com.moneytrack.repository.CategoriaRepository;
import com.moneytrack.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;
    private final UsuarioRepository usuarioRepository;

    public CategoriaService(CategoriaRepository categoriaRepository,
                             UsuarioRepository usuarioRepository) {
        this.categoriaRepository = categoriaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public List<Categoria> listar(Long usuarioId) {
        return categoriaRepository.findByUsuarioId(usuarioId);
    }

    public List<Categoria> listarPorTipo(Long usuarioId, TipoMovimiento tipo) {
        return categoriaRepository.findByUsuarioIdAndTipo(usuarioId, tipo);
    }

    public Categoria crear(Long usuarioId, CategoriaRequest request) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Categoria categoria = new Categoria();
        categoria.setNombre(request.getNombre());
        categoria.setTipo(request.getTipo());
        categoria.setUsuario(usuario);

        return categoriaRepository.save(categoria);
    }

    public Categoria editar(Long usuarioId, Long categoriaId, CategoriaRequest request) {
        Categoria categoria = categoriaRepository.findById(categoriaId)
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        if (!categoria.getUsuario().getId().equals(usuarioId)) {
            throw new RuntimeException("No tienes permiso para editar esta categoría");
        }

        categoria.setNombre(request.getNombre());
        categoria.setTipo(request.getTipo());

        return categoriaRepository.save(categoria);
    }

    public void eliminar(Long usuarioId, Long categoriaId) {
        Categoria categoria = categoriaRepository.findById(categoriaId)
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        if (!categoria.getUsuario().getId().equals(usuarioId)) {
            throw new RuntimeException("No tienes permiso para eliminar esta categoría");
        }

        categoriaRepository.delete(categoria);
    }
}
