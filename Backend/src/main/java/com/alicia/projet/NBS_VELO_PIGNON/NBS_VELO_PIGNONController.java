package com.alicia.projet.NBS_VELO_PIGNON;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_PIGNONController {

    private final NBS_VELO_PIGNONRepository repository;

    public NBS_VELO_PIGNONController(NBS_VELO_PIGNONRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_PIGNON")
    public List<NBS_VELO_PIGNON> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_PIGNON/{id}")
    public NBS_VELO_PIGNON getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
