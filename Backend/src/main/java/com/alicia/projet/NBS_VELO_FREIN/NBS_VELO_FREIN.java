package com.alicia.projet.NBS_VELO_FREIN;

import jakarta.persistence.*;

@Entity
@Table(name = "NBS_VELO_FREIN")
public class NBS_VELO_FREIN {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "VELOFREIN_ID")
    private Integer id;

    @Column(name = "VELOFREIN_Libelle")
    private String libelle;

    // Getters & Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getLibelle() { return libelle; }
    public void setLibelle(String libelle) { this.libelle = libelle; }
}
