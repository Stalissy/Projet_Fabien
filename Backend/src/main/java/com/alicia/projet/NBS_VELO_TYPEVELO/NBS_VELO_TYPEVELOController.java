package com.alicia.projet.NBS_VELO_TYPEVELO;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELO_TYPEVELOController {

    private final NBS_VELO_TYPEVELORepository repository;

    public NBS_VELO_TYPEVELOController(NBS_VELO_TYPEVELORepository repository) {
        this.repository = repository;
    }

    @GetMapping("/NBS_VELO_TYPEVELO")
    public List<NBS_VELO_TYPEVELO> getAll() {
        return repository.findAll();
    }

    @GetMapping("/NBS_VELO_TYPEVELO/{id}")
    public NBS_VELO_TYPEVELO getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }
}
