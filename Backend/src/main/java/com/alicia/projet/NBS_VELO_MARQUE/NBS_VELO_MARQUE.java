package com.alicia.projet.NBS_VELO_MARQUE;

import jakarta.persistence.*;

@Entity
@Table(name = "NBS_VELO_MARQUE")
public class NBS_VELO_MARQUE {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "Libelle")
    private String libelle;

    // Getters & Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getLibelle() { return libelle; }
    public void setLibelle(String libelle) { this.libelle = libelle; }
}
