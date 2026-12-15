package com.alicia.projet.NBS_DOSSIER;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/velos")
public class NBS_DOSSIERController {

    private final NBS_DOSSIERRepository dossierRepository;
    private final PhotoArchiveService photoArchiveService;

    public NBS_DOSSIERController(NBS_DOSSIERRepository dossierRepository,
                                 PhotoArchiveService photoArchiveService) {
        this.dossierRepository = dossierRepository;
        this.photoArchiveService = photoArchiveService;
    }

    /**
     * GET /api/velos/{id}/dossiers
     * Retourne l'historique des dossiers d'un vélo avec client et vélo joint.
     */
    @GetMapping("/{id}/dossiers")
    public ResponseEntity<List<NBS_DOSSIERDetailDTO>> getDossiersParVelo(@PathVariable Integer id) {
        List<NBS_DOSSIERDetailDTO> result = dossierRepository.findDetailsByVeloId(id);
        return ResponseEntity.ok(result);
    }

    /**
     * GET /api/velos/{id}/photos
     * Liste les n° de dossiers et, pour chacun, les fichiers-image 02/03/04.
     */
    @GetMapping("/{id}/photos")
    public List<DossierPhotos> getPhotosParVelo(@PathVariable Integer id) {
        List<Integer> dosIds = dossierRepository.findDetailsByVeloId(id)
                .stream()
                .map(NBS_DOSSIERDetailDTO::getDosId)
                .toList();
        return photoArchiveService.trouverPhotosParDossiers(dosIds);
    }

    /**
     * GET /api/velos/photos/{dosId}/{nomFichier}
     * Sert une image (pour <img src="...">).
     */
    @GetMapping("/photos/{dosId}/{nomFichier}")
    public ResponseEntity<byte[]> getImage(@PathVariable Integer dosId,
                                           @PathVariable String nomFichier) throws IOException {
        byte[] bytes = photoArchiveService.lireImage(dosId, nomFichier);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.IMAGE_JPEG);
        return new ResponseEntity<>(bytes, headers, HttpStatus.OK);
    }
}