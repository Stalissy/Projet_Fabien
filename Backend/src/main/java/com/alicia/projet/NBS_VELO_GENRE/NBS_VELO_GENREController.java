package com.alicia.projet.NBS_VELO_GENRE;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_GENREController {

    private final NBS_VELO_GENRERepository repository;

    public NBS_VELO_GENREController(NBS_VELO_GENRERepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_GENRE")
    public List<NBS_VELO_GENRE> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_GENRE/{id}")
    public NBS_VELO_GENRE getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
