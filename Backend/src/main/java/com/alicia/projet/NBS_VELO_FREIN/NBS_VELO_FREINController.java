package com.alicia.projet.NBS_VELO_FREIN;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_FREINController {

    private final NBS_VELO_FREINRepository repository;

    public NBS_VELO_FREINController(NBS_VELO_FREINRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_FREIN")
    public List<NBS_VELO_FREIN> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_FREIN/{id}")
    public NBS_VELO_FREIN getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
