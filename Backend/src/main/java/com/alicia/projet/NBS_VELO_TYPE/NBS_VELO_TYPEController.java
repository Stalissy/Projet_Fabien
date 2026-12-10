package com.alicia.projet.NBS_VELO_TYPE;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_TYPEController {

    private final NBS_VELO_TYPERepository repository;

    public NBS_VELO_TYPEController(NBS_VELO_TYPERepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_TYPE")
    public List<NBS_VELO_TYPE> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_TYPE/{id}")
    public NBS_VELO_TYPE getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}