package com.alicia.projet.NBS_VELO_TAILLEROUE;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_TAILLEROUEController {

    private final NBS_VELO_TAILLEROUERepository repository;

    public NBS_VELO_TAILLEROUEController(NBS_VELO_TAILLEROUERepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_TAILLEROUE")
    public List<NBS_VELO_TAILLEROUE> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_TAILLEROUE/{id}")
    public NBS_VELO_TAILLEROUE getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
