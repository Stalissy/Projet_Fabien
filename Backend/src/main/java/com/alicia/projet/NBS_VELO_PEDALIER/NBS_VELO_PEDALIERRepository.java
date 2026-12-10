package com.alicia.projet.NBS_VELO_PEDALIER;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_PEDALIERRepository extends JpaRepository<NBS_VELO_PEDALIER, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_PEDALIER> findByNomContainingIgnoreCase(String nom);
}
