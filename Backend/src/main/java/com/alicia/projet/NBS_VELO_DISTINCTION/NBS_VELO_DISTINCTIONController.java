package com.alicia.projet.NBS_VELO_DISTINCTION;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_DISTINCTIONController {

    private final NBS_VELO_DISTINCTIONRepository repository;

    public NBS_VELO_DISTINCTIONController(NBS_VELO_DISTINCTIONRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_DISTINCTION")
    public List<NBS_VELO_DISTINCTION> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_DISTINCTION/{id}")
    public NBS_VELO_DISTINCTION getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
