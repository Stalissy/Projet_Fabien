package com.alicia.projet.NBS_VELO_COULEUR;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_COULEURController {

    private final NBS_VELO_COULEURRepository repository;

    public NBS_VELO_COULEURController(NBS_VELO_COULEURRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_COULEUR")
    public List<NBS_VELO_COULEUR> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_COULEUR/{id}")
    public NBS_VELO_COULEUR getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}