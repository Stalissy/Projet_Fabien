import sys
import os

# Dossier du script = Projet Fabien/Python
# On remonte d'un niveau (Projet Fabien) puis on descend dans Backend
RACINE_BACKEND = os.path.join(
    os.path.dirname(os.path.abspath(__file__)), "..", "Backend"
)
PACKAGE_BASE = "com.alicia.projet"


def generer_table(nom_table):
    package = f"{PACKAGE_BASE}.{nom_table}"

    # Chemin absolu vers le dossier de destination
    chemin_dossier = os.path.join(
        RACINE_BACKEND, "src", "main", "java",
        *PACKAGE_BASE.split("."), nom_table
    )

    os.makedirs(chemin_dossier, exist_ok=True)

    contenu_entite = f'''package {package};

import jakarta.persistence.*;

@Entity
@Table(name = "{nom_table}")
public class {nom_table} {{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "Libelle")
    private String libelle;

    // Getters & Setters
    public Integer getId() {{ return id; }}
    public void setId(Integer id) {{ this.id = id; }}
    public String getLibelle() {{ return libelle; }}
    public void setLibelle(String libelle) {{ this.libelle = libelle; }}
}}
'''

    contenu_repo = f'''package {package};

import org.springframework.data.jpa.repository.JpaRepository;

public interface {nom_table}Repository extends JpaRepository<{nom_table}, Integer> {{
    // Méthodes de recherche si besoin
    // List<{nom_table}> findByNomContainingIgnoreCase(String nom);
}}
'''

    contenu_controller = f'''package {package};

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class {nom_table}Controller {{

    private final {nom_table}Repository repository;

    public {nom_table}Controller({nom_table}Repository repository) {{
        this.repository = repository;
    }}

    @GetMapping("/{nom_table}")
    public List<{nom_table}> getAll() {{
        return repository.findAll();
    }}

    @GetMapping("/{nom_table}/{{id}}")
    public {nom_table} getById(@PathVariable Integer id) {{
        return repository.findById(id).orElse(null);
    }}
}}
'''

    fichiers = {
        f"{nom_table}.java": contenu_entite,
        f"{nom_table}Repository.java": contenu_repo,
        f"{nom_table}Controller.java": contenu_controller,
    }

    for nom_fichier, contenu in fichiers.items():
        chemin = os.path.join(chemin_dossier, nom_fichier)
        with open(chemin, "w", encoding="utf-8") as f:
            f.write(contenu)
        print(f"  créé : {chemin}")

    print(f"\nTable '{nom_table}' générée.")


liste = ["PEDALIER", "PIGNON", "PNEU", "TAILLEROUE", "TYPEVELO", "VENTE", "DISTINCTION", "FOURCHE"]
for i in liste:
    generer_table("NBS_VELO_" + i)
