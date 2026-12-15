package com.alicia.projet.NBS_DOSSIER;

import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Stream;

@Service
public class PhotoArchiveService {

    private static final String RACINE = "X:\\BB-ARCHIVES-CLIENTS-PHOTOS";
    private static final List<String> PREFIXES = List.of("02", "03", "04");
    private static final Set<String> EXTENSIONS_IMAGE =
            Set.of("jpg", "jpeg", "png", "gif", "bmp", "webp", "tif", "tiff");

    /**
     * Retourne, pour chaque n° de dossier, la liste des fichiers-image
     * dont le nom commence par 02, 03 ou 04.
     */
    public List<DossierPhotos> trouverPhotosParDossiers(List<Integer> dosIds) {
        List<DossierPhotos> resultat = new ArrayList<>();

        for (Integer dosId : dosIds) {
            Path dossier = Paths.get(RACINE, String.valueOf(dosId));

            if (!Files.isDirectory(dossier)) {
                // Pas de dossier photos pour ce n° de dossier
                resultat.add(new DossierPhotos(dosId, List.of()));
                continue;
            }

            List<String> fichiers = new ArrayList<>();
            try (Stream<Path> stream = Files.list(dossier)) {
                fichiers = stream
                        .filter(Files::isRegularFile)
                        .filter(p -> {
                            String nom = p.getFileName().toString().toLowerCase(Locale.ROOT);
                            boolean prefixOk = PREFIXES.stream().anyMatch(nom::startsWith);
                            String ext = nom.substring(nom.lastIndexOf('.') + 1);
                            return prefixOk && EXTENSIONS_IMAGE.contains(ext);
                        })
                        .map(p -> p.getFileName().toString())
                        .sorted()
                        .toList();
            } catch (IOException e) {
                // Dossier illisible / inaccessible → on renvoie une liste vide
                System.err.println("Impossible de lire " + dossier + " : " + e.getMessage());
            }

            resultat.add(new DossierPhotos(dosId, fichiers));
        }

        return resultat;
    }

    /**
     * Retourne le contenu binaire d'une image (pour l'affichage via <img>).
     * Le nom de fichier est validé pour éviter toute traversée de chemin (../).
     */
    public byte[] lireImage(Integer dosId, String nomFichier) throws IOException {
        // Sécurité : interdit tout séparateur de chemin dans le nom
        if (nomFichier.contains("..") || nomFichier.contains("/") || nomFichier.contains("\\")) {
            throw new SecurityException("Nom de fichier invalide");
        }
        Path chemin = Paths.get(RACINE, String.valueOf(dosId), nomFichier).normalize();
        if (!chemin.startsWith(Paths.get(RACINE))) {
            throw new SecurityException("Accès hors de la racine autorisée");
        }
        return Files.readAllBytes(chemin);
    }
}