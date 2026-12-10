package com.alicia.projet.NBS_VELO_DISTINCTION;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_DISTINCTIONRepository extends JpaRepository<NBS_VELO_DISTINCTION, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_DISTINCTION> findByNomContainingIgnoreCase(String nom);
}
