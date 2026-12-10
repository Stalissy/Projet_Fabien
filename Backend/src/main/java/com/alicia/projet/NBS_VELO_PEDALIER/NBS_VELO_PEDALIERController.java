package com.alicia.projet.NBS_VELO_PEDALIER;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_PEDALIERController {

    private final NBS_VELO_PEDALIERRepository repository;

    public NBS_VELO_PEDALIERController(NBS_VELO_PEDALIERRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_PEDALIER")
    public List<NBS_VELO_PEDALIER> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_PEDALIER/{id}")
    public NBS_VELO_PEDALIER getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
