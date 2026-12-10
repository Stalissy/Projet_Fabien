package com.alicia.projet.NBS_VELO_PIGNON;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_PIGNONRepository extends JpaRepository<NBS_VELO_PIGNON, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_PIGNON> findByNomContainingIgnoreCase(String nom);
}
