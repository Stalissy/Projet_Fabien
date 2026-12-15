package com.alicia.projet.NBS_VELO;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface NBS_VELORepository extends JpaRepository<NBS_VELO, Integer> {

    // Recherche combinée : tous les critères non vides sont appliqués
    @Query("SELECT v FROM NBS_VELO v WHERE " +
           "(:marque IS NULL OR LOWER(v.marque) LIKE LOWER(CONCAT('%', :marque, '%'))) AND " +
           "(:couleur IS NULL OR LOWER(v.couleur) LIKE LOWER(CONCAT('%', :couleur, '%'))) AND " +
           "(:modele IS NULL OR LOWER(v.typeVelo) LIKE LOWER(CONCAT('%', :modele, '%'))) AND " +
           "(:genre IS NULL OR LOWER(v.genre) LIKE LOWER(CONCAT('%', :genre, '%'))) AND " +
           "(:imatriculation IS NULL OR LOWER(v.idImmatriculation) LIKE LOWER(CONCAT('%', :imatriculation, '%')))")
    List<NBS_VELO> search(
            @Param("marque") String marque,
            @Param("couleur") String couleur,
            @Param("modele") String modele,
            @Param("genre") String genre,
            @Param("imatriculation") String imatriculation
    );
}