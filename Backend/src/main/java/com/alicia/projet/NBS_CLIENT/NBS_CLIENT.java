package com.alicia.projet.NBS_CLIENT;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.time.LocalDate;

@Entity
@Table(name = "NBS_CLIENT")
public class NBS_CLIENT {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Dkey")
    private Integer dkey;

    @Column(name = "IDGestan")
    private Integer idGestan;

    @Column(name = "Civilite")
    private Integer civilite;

    @Column(name = "Prenom")
    private String prenom;

    @Column(name = "Nom")
    private String nom;

    @Column(name = "Adresse1")
    private String adresse1;

    @Column(name = "Adresse2")
    private String adresse2;

    @Column(name = "CodePostal")
    private String codePostal;

    @Column(name = "Ville")
    private String ville;

    @Column(name = "Mail")
    private String mail;

    @Column(name = "Telephone1")
    private String telephone1;

    @Column(name = "Telephone2")
    private String telephone2;

    @Column(name = "DateCreation")
    private LocalDateTime dateCreation;

    @Column(name = "DateModification")
    private LocalDateTime dateModification;

    @Column(name = "Inactif")
    private Boolean inactif;

    @Column(name = "DateSuppression")
    private LocalDateTime dateSuppression;

    @Column(name = "DateImport")
    private LocalDateTime dateImport;

    @Column(name = "DateImportOdoo")
    private LocalDate dateImportOdoo;

    @Column(name = "DateEnvoiMail")
    private LocalDateTime dateEnvoiMail;

    @Column(name = "IdentifiantPersonnel")
    private String identifiantPersonnel;

    // Getters & Setters
    public Integer getDkey() { return dkey; }
    public void setDkey(Integer dkey) { this.dkey = dkey; }
    public Integer getIdGestan() { return idGestan; }
    public void setIdGestan(Integer idGestan) { this.idGestan = idGestan; }
    public Integer getCivilite() { return civilite; }
    public void setCivilite(Integer civilite) { this.civilite = civilite; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getAdresse1() { return adresse1; }
    public void setAdresse1(String adresse1) { this.adresse1 = adresse1; }
    public String getAdresse2() { return adresse2; }
    public void setAdresse2(String adresse2) { this.adresse2 = adresse2; }
    public String getCodePostal() { return codePostal; }
    public void setCodePostal(String codePostal) { this.codePostal = codePostal; }
    public String getVille() { return ville; }
    public void setVille(String ville) { this.ville = ville; }
    public String getMail() { return mail; }
    public void setMail(String mail) { this.mail = mail; }
    public String getTelephone1() { return telephone1; }
    public void setTelephone1(String telephone1) { this.telephone1 = telephone1; }
    public String getTelephone2() { return telephone2; }
    public void setTelephone2(String telephone2) { this.telephone2 = telephone2; }
    public LocalDateTime getDateCreation() { return dateCreation; }
    public void setDateCreation(LocalDateTime dateCreation) { this.dateCreation = dateCreation; }
    public LocalDateTime getDateModification() { return dateModification; }
    public void setDateModification(LocalDateTime dateModification) { this.dateModification = dateModification; }
    public Boolean getInactif() { return inactif; }
    public void setInactif(Boolean inactif) { this.inactif = inactif; }
    public LocalDateTime getDateSuppression() { return dateSuppression; }
    public void setDateSuppression(LocalDateTime dateSuppression) { this.dateSuppression = dateSuppression; }
    public LocalDateTime getDateImport() { return dateImport; }
    public void setDateImport(LocalDateTime dateImport) { this.dateImport = dateImport; }
    public LocalDate getDateImportOdoo() { return dateImportOdoo; }
    public void setDateImportOdoo(LocalDate dateImportOdoo) { this.dateImportOdoo = dateImportOdoo; }
    public LocalDateTime getDateEnvoiMail() { return dateEnvoiMail; }
    public void setDateEnvoiMail(LocalDateTime dateEnvoiMail) { this.dateEnvoiMail = dateEnvoiMail; }
    public String getIdentifiantPersonnel() { return identifiantPersonnel; }
    public void setIdentifiantPersonnel(String identifiantPersonnel) { this.identifiantPersonnel = identifiantPersonnel; }
}