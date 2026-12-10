package com.alicia.projet.NBS_VELO_GENRE;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_GENRERepository extends JpaRepository<NBS_VELO_GENRE, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_GENRE> findByNomContainingIgnoreCase(String nom);
}
