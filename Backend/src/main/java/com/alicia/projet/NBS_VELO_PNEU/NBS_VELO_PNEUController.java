package com.alicia.projet.NBS_VELO_PNEU;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_PNEUController {

    private final NBS_VELO_PNEURepository repository;

    public NBS_VELO_PNEUController(NBS_VELO_PNEURepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_PNEU")
    public List<NBS_VELO_PNEU> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_PNEU/{id}")
    public NBS_VELO_PNEU getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
