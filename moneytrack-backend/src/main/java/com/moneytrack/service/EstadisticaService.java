package com.moneytrack.service;

import com.moneytrack.repository.MovimientoRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class EstadisticaService {

    private final MovimientoRepository movimientoRepository;

    public EstadisticaService(MovimientoRepository movimientoRepository) {
        this.movimientoRepository = movimientoRepository;
    }

    public List<Map<String, Object>> gastosPorCategoria(Long usuarioId) {
        List<Object[]> resultados = movimientoRepository.gastosPorCategoria(usuarioId);
        List<Map<String, Object>> lista = new ArrayList<>();

        for (Object[] fila : resultados) {
            Map<String, Object> item = new HashMap<>();
            item.put("categoria", fila[0] != null ? fila[0] : "Sin categoría");
            item.put("total", fila[1]);
            lista.add(item);
        }

        return lista;
    }

    public List<Map<String, Object>> evolucionMensual(Long usuarioId) {
        List<Object[]> resultados = movimientoRepository.evolucionMensual(usuarioId);
        List<Map<String, Object>> lista = new ArrayList<>();

        for (Object[] fila : resultados) {
            Map<String, Object> item = new HashMap<>();
            item.put("mes", fila[0]);
            item.put("anio", fila[1]);
            item.put("tipo", fila[2]);
            item.put("total", fila[3]);
            lista.add(item);
        }

        return lista;
    }
}
