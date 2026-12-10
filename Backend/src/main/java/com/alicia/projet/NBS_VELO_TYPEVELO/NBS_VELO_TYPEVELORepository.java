package com.alicia.projet.NBS_VELO_TYPEVELO;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NBS_VELO_TYPEVELORepository extends JpaRepository<NBS_VELO_TYPEVELO, Integer> {
    // Méthodes de recherche si besoin
    // List<NBS_VELO_TYPEVELO> findByNomContainingIgnoreCase(String nom);
}
