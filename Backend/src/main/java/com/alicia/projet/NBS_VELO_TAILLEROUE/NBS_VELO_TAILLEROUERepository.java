package com.alicia.projet.NBS_VELO_TAILLEROUE;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_TAILLEROUERepository extends JpaRepository<NBS_VELO_TAILLEROUE, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_TAILLEROUE> findByNomContainingIgnoreCase(String nom);
}
