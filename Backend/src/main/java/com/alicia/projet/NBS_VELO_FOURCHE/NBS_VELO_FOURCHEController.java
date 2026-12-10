package com.alicia.projet.NBS_VELO_FOURCHE;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_FOURCHEController {

    private final NBS_VELO_FOURCHERepository repository;

    public NBS_VELO_FOURCHEController(NBS_VELO_FOURCHERepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_FOURCHE")
    public List<NBS_VELO_FOURCHE> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_FOURCHE/{id}")
    public NBS_VELO_FOURCHE getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
