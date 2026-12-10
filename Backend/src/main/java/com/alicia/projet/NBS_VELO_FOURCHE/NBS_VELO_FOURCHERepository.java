package com.alicia.projet.NBS_VELO_FOURCHE;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_FOURCHERepository extends JpaRepository<NBS_VELO_FOURCHE, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_FOURCHE> findByNomContainingIgnoreCase(String nom);
}
