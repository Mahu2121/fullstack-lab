package org.dam.velumi.controller;

import org.dam.velumi.model.Visita;
import org.dam.velumi.repository.VisitaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/visitas")
public class VisitaController {

    private final VisitaRepository repo;

    public VisitaController(VisitaRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Visita registrar(@RequestBody Visita visita) {
        return repo.save(visita);
    }

    @GetMapping
    public List<Visita> listar() {
        return repo.findAll();
    }
}