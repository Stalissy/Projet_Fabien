package com.alicia.projet.NBS_CLIENT;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_CLIENTController {

    private final NBS_CLIENTRepository repository;

    public NBS_CLIENTController(NBS_CLIENTRepository repository) {
        this.repository = repository;
    }

    // Renvoie tous les clients
    @GetMapping("/NBS_CLIENT")
    public List<NBS_CLIENT> getAll() {
        return repository.findAll();
    }

    // Renvoie un client par sa clé (Dkey)
    @GetMapping("/NBS_CLIENT/{id}")
    public NBS_CLIENT getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }

    // Recherche combinée : envoie les critères non vides
    @GetMapping("/NBS_CLIENT/search")
    public List<NBS_CLIENT> search(
            @RequestParam(required = false) String nom,
            @RequestParam(required = false) String prenom,
            @RequestParam(required = false) String ville) {

        // Convertit les valeurs vides en null pour la requête JPQL
        String n = (nom != null && !nom.isEmpty()) ? nom : null;
        String p = (prenom != null && !prenom.isEmpty()) ? prenom : null;
        String v = (ville != null && !ville.isEmpty()) ? ville : null;

        return repository.search(n, p, v);
    }
}