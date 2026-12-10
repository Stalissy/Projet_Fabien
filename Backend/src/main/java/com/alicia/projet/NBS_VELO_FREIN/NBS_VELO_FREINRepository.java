package com.alicia.projet.NBS_VELO_FREIN;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_FREINRepository extends JpaRepository<NBS_VELO_FREIN, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_FREIN> findByNomContainingIgnoreCase(String nom);
}
