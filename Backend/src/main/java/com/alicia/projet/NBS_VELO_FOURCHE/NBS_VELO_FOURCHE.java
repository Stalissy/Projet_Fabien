package com.alicia.projet.NBS_VELO_FOURCHE;

import jakarta.persistence.*;

@Entity
@Table(name = "NBS_VELO_FOURCHE")
public class NBS_VELO_FOURCHE {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "FOURCHE_ID")       // ← ajouté
    private Integer id;

    @Column(name = "FOURCHE_Libelle")  // ← corrigé
    private String libelle;

    // Getters & Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getLibelle() { return libelle; }
    public void setLibelle(String libelle) { this.libelle = libelle; }
}