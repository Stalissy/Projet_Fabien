package com.alicia.projet.NBS_VELO_MODELE;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_MODELERepository extends JpaRepository<NBS_VELO_MODELE, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_MODELE> findByNomContainingIgnoreCase(String nom);
}
