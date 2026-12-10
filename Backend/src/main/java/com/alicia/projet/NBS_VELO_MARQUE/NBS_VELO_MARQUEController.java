package com.alicia.projet.NBS_VELO_MARQUE;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_MARQUEController {

    private final NBS_VELO_MARQUERepository repository;

    public NBS_VELO_MARQUEController(NBS_VELO_MARQUERepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_MARQUE")
    public List<NBS_VELO_MARQUE> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_MARQUE/{id}")
    public NBS_VELO_MARQUE getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
