package com.alicia.projet.NBS_VELO;

import jakarta.persistence.*;

@Entity
@Table(name = "NBS_VELO")   // ← remplace par le nom exact de ta table
public class NBS_VELO {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID")
    private Integer id;

    @Column(name = "IDClientNBS")
    private Integer idClientNBS;

    @Column(name = "IDClient")
    private String idClient;

    @Column(name = "Type")
    private String type;

    @Column(name = "Genre")
    private String genre;

    @Column(name = "Electrique")
    private Boolean electrique;

    @Column(name = "TypeVelo")
    private String typeVelo;

    @Column(name = "Couleur")
    private String couleur;

    @Column(name = "Marque")
    private String marque;

    @Column(name = "Modele")
    private String modele;

    @Column(name = "Distinction")
    private String distinction;

    @Column(name = "TailleRoue")
    private String tailleRoue;

    @Column(name = "InfoSup")
    private String infoSup;

    @Column(name = "IDFluxVelo")
    private Integer idFluxVelo;

    @Column(name = "NoVeloParc")
    private String noVeloParc;

    @Column(name = "Fourche")
    private String fourche;

    @Column(name = "NoRoue")
    private String noRoue;

    @Column(name = "NoOccasion")
    private String noOccasion;

    @Column(name = "Frein")
    private String frein;

    @Column(name = "PneuAvant")
    private String pneuAvant;

    @Column(name = "PneuAvantETRTO")
    private String pneuAvantETRTO;

    @Column(name = "PneuArriere")
    private String pneuArriere;

    @Column(name = "PneuArriereETRTO")
    private String pneuArriereETRTO;

    @Column(name = "Pedalier")
    private String pedalier;

    @Column(name = "PedalierDenture")
    private String pedalierDenture;

    @Column(name = "Pignon")
    private String pignon;

    @Column(name = "PignonNb")
    private String pignonNb;

    @Column(name = "PignonDenture")
    private String pignonDenture;

    @Column(name = "id_immatriculation")
    private String idImmatriculation;

    @Column(name = "id_immatriculation_ancien")
    private String idImmatriculationAncien;

    // getters & setters (générés par l'IDE : Alt+Insert → Getters and Setters)
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Integer getIdClientNBS() { return idClientNBS; }
    public void setIdClientNBS(Integer idClientNBS) { this.idClientNBS = idClientNBS; }
    public String getIdClient() { return idClient; }
    public void setIdClient(String idClient) { this.idClient = idClient; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public Boolean getElectrique() { return electrique; }
    public void setElectrique(Boolean electrique) { this.electrique = electrique; }
    public String getTypeVelo() { return typeVelo; }
    public void setTypeVelo(String typeVelo) { this.typeVelo = typeVelo; }
    public String getCouleur() { return couleur; }
    public void setCouleur(String couleur) { this.couleur = couleur; }
    public String getMarque() { return marque; }
    public void setMarque(String marque) { this.marque = marque; }
    public String getModele() { return modele; }
    public void setModele(String modele) { this.modele = modele; }
    public String getDistinction() { return distinction; }
    public void setDistinction(String distinction) { this.distinction = distinction; }
    public String getTailleRoue() { return tailleRoue; }
    public void setTailleRoue(String tailleRoue) { this.tailleRoue = tailleRoue; }
    public String getInfoSup() { return infoSup; }
    public void setInfoSup(String infoSup) { this.infoSup = infoSup; }
    public Integer getIdFluxVelo() { return idFluxVelo; }
    public void setIdFluxVelo(Integer idFluxVelo) { this.idFluxVelo = idFluxVelo; }
    public String getNoVeloParc() { return noVeloParc; }
    public void setNoVeloParc(String noVeloParc) { this.noVeloParc = noVeloParc; }
    public String getFourche() { return fourche; }
    public void setFourche(String fourche) { this.fourche = fourche; }
    public String getNoRoue() { return noRoue; }
    public void setNoRoue(String noRoue) { this.noRoue = noRoue; }
    public String getNoOccasion() { return noOccasion; }
    public void setNoOccasion(String noOccasion) { this.noOccasion = noOccasion; }
    public String getFrein() { return frein; }
    public void setFrein(String frein) { this.frein = frein; }
    public String getPneuAvant() { return pneuAvant; }
    public void setPneuAvant(String pneuAvant) { this.pneuAvant = pneuAvant; }
    public String getPneuAvantETRTO() { return pneuAvantETRTO; }
    public void setPneuAvantETRTO(String pneuAvantETRTO) { this.pneuAvantETRTO = pneuAvantETRTO; }
    public String getPneuArriere() { return pneuArriere; }
    public void setPneuArriere(String pneuArriere) { this.pneuArriere = pneuArriere; }
    public String getPneuArriereETRTO() { return pneuArriereETRTO; }
    public void setPneuArriereETRTO(String pneuArriereETRTO) { this.pneuArriereETRTO = pneuArriereETRTO; }
    public String getPedalier() { return pedalier; }
    public void setPedalier(String pedalier) { this.pedalier = pedalier; }
    public String getPedalierDenture() { return pedalierDenture; }
    public void setPedalierDenture(String pedalierDenture) { this.pedalierDenture = pedalierDenture; }
    public String getPignon() { return pignon; }
    public void setPignon(String pignon) { this.pignon = pignon; }
    public String getPignonNb() { return pignonNb; }
    public void setPignonNb(String pignonNb) { this.pignonNb = pignonNb; }
    public String getPignonDenture() { return pignonDenture; }
    public void setPignonDenture(String pignonDenture) { this.pignonDenture = pignonDenture; }
    public String getIdImmatriculation() { return idImmatriculation; }
    public void setIdImmatriculation(String idImmatriculation) { this.idImmatriculation = idImmatriculation; }
    public String getIdImmatriculationAncien() { return idImmatriculationAncien; }
    public void setIdImmatriculationAncien(String idImmatriculationAncien) { this.idImmatriculationAncien = idImmatriculationAncien; }
}