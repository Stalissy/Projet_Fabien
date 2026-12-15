package com.alicia.projet.NBS_DOSSIER;

import java.time.LocalDateTime;

public interface NBS_DOSSIERDetailDTO {

    Integer getDosId();
    String getDosTypeReparation();
    LocalDateTime getDosDate();
    LocalDateTime getDosEntreeVelo();
    LocalDateTime getDosSortieVelo();

    Integer getVeloId();
    String getVeloMarque();
    String getVeloModele();
    String getVeloCouleur();
    String getVeloTypeVelo();
    Boolean getVeloElectrique();

    Integer getClientDkey();
    String getClientPrenom();
    String getClientNom();
    String getClientMail();
    String getClientTelephone1();
}