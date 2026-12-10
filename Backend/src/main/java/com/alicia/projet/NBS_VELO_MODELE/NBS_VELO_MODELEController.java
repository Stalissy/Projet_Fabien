package com.alicia.projet.NBS_VELO_MODELE;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_MODELEController {

    private final NBS_VELO_MODELERepository repository;

    public NBS_VELO_MODELEController(NBS_VELO_MODELERepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_MODELE")
    public List<NBS_VELO_MODELE> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_MODELE/{id}")
    public NBS_VELO_MODELE getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
