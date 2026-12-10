package com.alicia.projet.NBS_VELO_PIGNON;

import jakarta.persistence.*;

@Entity
@Table(name = "NBS_VELO_PIGNON")
public class NBS_VELO_PIGNON {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "VELOPIGNON_ID")
    private Integer id;

    @Column(name = "VELOPIGNON_Libelle")
    private String libelle;

    // Getters & Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getLibelle() { return libelle; }
    public void setLibelle(String libelle) { this.libelle = libelle; }
}
