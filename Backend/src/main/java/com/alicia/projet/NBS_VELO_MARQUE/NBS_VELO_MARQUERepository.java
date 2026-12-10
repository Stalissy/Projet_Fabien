package com.alicia.projet.NBS_VELO_MARQUE;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_MARQUERepository extends JpaRepository<NBS_VELO_MARQUE, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_MARQUE> findByNomContainingIgnoreCase(String nom);
}
