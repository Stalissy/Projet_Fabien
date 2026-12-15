package com.alicia.projet.NBS_VELO;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class NBS_VELOController {

    private final NBS_VELORepository repository;

    public NBS_VELOController(NBS_VELORepository repository) {
        this.repository = repository;
    }

    // Renvoie tous les vélos
    @GetMapping("/NBS_VELO")
    public List<NBS_VELO> getAll() {
        return repository.findAll();
    }

    // Renvoie un vélo par son ID
    @GetMapping("/NBS_VELO/{id}")
    public NBS_VELO getById(@PathVariable Integer id) {
        return repository.findById(id).orElse(null);
    }

    // Recherche combinée : envoie les critères non vides
    @GetMapping("/NBS_VELO/search")
    public List<NBS_VELO> search(
            @RequestParam(required = false) String marque,
            @RequestParam(required = false) String couleur,
            @RequestParam(required = false) String modele,
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String imatriculation,   // texte (déjà là)
            @RequestParam(required = false) String immat) {          // "avec"/"sans" (nouveau)

        String m = (marque != null && !marque.isEmpty()) ? marque : null;
        String c = (couleur != null && !couleur.isEmpty()) ? couleur : null;
        String mo = (modele != null && !modele.isEmpty()) ? modele : null;
        String g = (genre != null && !genre.isEmpty()) ? genre : null;
        String im = (imatriculation != null && !imatriculation.isEmpty()) ? imatriculation : null;

        // 1) recherche SQL classique (le texte est déjà géré par le repository)
        List<NBS_VELO> resultats = repository.search(m, c, mo, g, im);

        // 2) filtre présence/absence appliqué en plus
        if ("avec".equals(immat)) {
            resultats = resultats.stream()
                .filter(v -> v.getIdImmatriculation() != null && !v.getIdImmatriculation().isBlank())
                .toList();
        } else if ("sans".equals(immat)) {
            resultats = resultats.stream()
                .filter(v -> v.getIdImmatriculation() == null || v.getIdImmatriculation().isBlank())
                .toList();
        }

        return resultats;
    }
}