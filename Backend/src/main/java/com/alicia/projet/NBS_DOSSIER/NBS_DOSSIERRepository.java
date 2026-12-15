package com.alicia.projet.NBS_DOSSIER;

//import com.alicia.projet.NBS_DOSSIER.NBS_DOSSIERDetailDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
//import org.springframework.stereotype.Repository;

import java.util.List;

//@Repository
public interface NBS_DOSSIERRepository extends JpaRepository<NBS_DOSSIER, Integer> {

    /**
     * Récupère tous les dossiers d'un vélo avec les infos vélo et client jointes.
     * Filtre : NBS_VELO.ID
     */
    @Query("""
        SELECT d.dosId AS dosId,
               d.dosTypeReparation AS dosTypeReparation,
               d.dosDate AS dosDate,
               d.dosEntreeVelo AS dosEntreeVelo,
               d.dosSortieVelo AS dosSortieVelo,
               v.id AS veloId,
               v.marque AS veloMarque,
               v.modele AS veloModele,
               v.couleur AS veloCouleur,
               v.typeVelo AS veloTypeVelo,
               v.electrique AS veloElectrique,
               c.dkey AS clientDkey,
               c.prenom AS clientPrenom,
               c.nom AS clientNom,
               c.mail AS clientMail,
               c.telephone1 AS clientTelephone1
        FROM NBS_DOSSIER d
        JOIN d.velo v
        JOIN d.client c
        WHERE v.id = :veloId
        ORDER BY d.dosDate DESC
    """)
    List<NBS_DOSSIERDetailDTO> findDetailsByVeloId(@Param("veloId") Integer veloId);
}