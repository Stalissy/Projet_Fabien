package com.alicia.projet.NBS_CLIENT;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
//import org.springframework.stereotype.Repository;

import java.util.List;

//@Repository
public interface NBS_CLIENTRepository extends JpaRepository<NBS_CLIENT, Integer> {

    @Query("""
        SELECT c FROM NBS_CLIENT c
        WHERE (:nom IS NULL OR c.nom = :nom)
          AND (:prenom IS NULL OR c.prenom = :prenom)
          AND (:ville IS NULL OR c.ville = :ville)
    """)
    List<NBS_CLIENT> search(@Param("nom") String nom,
                            @Param("prenom") String prenom,
                            @Param("ville") String ville);
}