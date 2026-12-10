package com.alicia.projet.NBS_VELO_PNEU;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_PNEURepository extends JpaRepository<NBS_VELO_PNEU, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_PNEU> findByNomContainingIgnoreCase(String nom);
}
