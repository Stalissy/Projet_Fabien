package com.alicia.projet.NBS_DOSSIER;

import com.alicia.projet.NBS_VELO.NBS_VELO;
import com.alicia.projet.NBS_CLIENT.NBS_CLIENT;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "NBS_DOSSIER")
public class NBS_DOSSIER {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "DOS_ID")
    private Integer dosId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "DOS_NoVelo", referencedColumnName = "ID")
    private NBS_VELO velo;          // <- attribut "velo" utilisé par la requête

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "DOS_NoClient", referencedColumnName = "Dkey")
    private NBS_CLIENT client;      // <- attribut "client" utilisé par la requête

    @Column(name = "DOS_Date")
    private LocalDateTime dosDate;

    @Column(name = "DOS_EntreeVelo")
    private LocalDateTime dosEntreeVelo;

    @Column(name = "DOS_SortieVelo")
    private LocalDateTime dosSortieVelo;

    @Column(name = "DOS_MailRdv")
    private LocalDateTime dosMailRdv;

    @Column(name = "DOS_mail_feedback")
    private LocalDateTime dosMailFeedback;

    @Column(name = "DOS_mail_feedback_sixmois")
    private LocalDateTime dosMailFeedbackSixMois;

    @Column(name = "DOS_mail_rappel_entreevelo")
    private LocalDateTime dosMailRappelEntreeVelo;

    @Column(name = "DOS_mail_feedback_google")
    private LocalDateTime dosMailFeedbackGoogle;

    @Column(name = "DOS_type_reparation")
    private String dosTypeReparation;

    // Getters & Setters
    public Integer getDosId() { return dosId; }
    public void setDosId(Integer dosId) { this.dosId = dosId; }
    public NBS_VELO getVelo() { return velo; }
    public void setVelo(NBS_VELO velo) { this.velo = velo; }
    public NBS_CLIENT getClient() { return client; }
    public void setClient(NBS_CLIENT client) { this.client = client; }
    public LocalDateTime getDosDate() { return dosDate; }
    public void setDosDate(LocalDateTime dosDate) { this.dosDate = dosDate; }
    public LocalDateTime getDosEntreeVelo() { return dosEntreeVelo; }
    public void setDosEntreeVelo(LocalDateTime dosEntreeVelo) { this.dosEntreeVelo = dosEntreeVelo; }
    public LocalDateTime getDosSortieVelo() { return dosSortieVelo; }
    public void setDosSortieVelo(LocalDateTime dosSortieVelo) { this.dosSortieVelo = dosSortieVelo; }
    public LocalDateTime getDosMailRdv() { return dosMailRdv; }
    public void setDosMailRdv(LocalDateTime dosMailRdv) { this.dosMailRdv = dosMailRdv; }
    public LocalDateTime getDosMailFeedback() { return dosMailFeedback; }
    public void setDosMailFeedback(LocalDateTime dosMailFeedback) { this.dosMailFeedback = dosMailFeedback; }
    public LocalDateTime getDosMailFeedbackSixMois() { return dosMailFeedbackSixMois; }
    public void setDosMailFeedbackSixMois(LocalDateTime dosMailFeedbackSixMois) { this.dosMailFeedbackSixMois = dosMailFeedbackSixMois; }
    public LocalDateTime getDosMailRappelEntreeVelo() { return dosMailRappelEntreeVelo; }
    public void setDosMailRappelEntreeVelo(LocalDateTime dosMailRappelEntreeVelo) { this.dosMailRappelEntreeVelo = dosMailRappelEntreeVelo; }
    public LocalDateTime getDosMailFeedbackGoogle() { return dosMailFeedbackGoogle; }
    public void setDosMailFeedbackGoogle(LocalDateTime dosMailFeedbackGoogle) { this.dosMailFeedbackGoogle = dosMailFeedbackGoogle; }
    public String getDosTypeReparation() { return dosTypeReparation; }
    public void setDosTypeReparation(String dosTypeReparation) { this.dosTypeReparation = dosTypeReparation; }
}



