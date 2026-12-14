package se.yrgo.metadataprovider.controller;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import se.yrgo.metadataprovider.dto.AlbumDto;
import se.yrgo.metadataprovider.dto.AlbumListDto;
import se.yrgo.metadataprovider.dto.StandaloneTrack;
import se.yrgo.metadataprovider.entity.Track;
import se.yrgo.metadataprovider.repository.TrackRepository;
import se.yrgo.metadataprovider.service.AlbumService;
import se.yrgo.metadataprovider.service.ArtistService;
import se.yrgo.metadataprovider.service.CatalogSyncService;
import se.yrgo.metadataprovider.service.TrackService;

import java.util.List;
import java.util.Set;

@CrossOrigin(origins = "*")
@RestController
public class CatalogController {
    private final CatalogSyncService syncService;
    private final AlbumService albumService;
    private final TrackService trackService;
    private final TrackRepository trackRepository;
    private final ArtistService artistService;

    public CatalogController(
            CatalogSyncService syncService,
            AlbumService albumService,
            TrackService trackService,
            TrackRepository trackRepository,
            ArtistService artistService
    ) {
        this.syncService = syncService;
        this.albumService = albumService;
        this.trackService = trackService;
        this.trackRepository = trackRepository;
        this.artistService = artistService;

    }

    @PostMapping("/sync")
    public ResponseEntity<String> syncCatalog() {
        try {
            syncService.syncFromDataGatherer();
        } catch (Exception e) {
            System.err.println(e.getMessage());
            throw new RuntimeException("Error while syncing catalog", e);
        }
        return ResponseEntity.ok("Catalog successfully synced.");
    }

    @GetMapping("/albums")
    public ResponseEntity<AlbumListDto> getAlbums(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "30") int size,
            @RequestParam(required = false) String track,
            @RequestParam(required = false) String album,
            @RequestParam(required = false) String artist,
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String year) {

        return ResponseEntity.ok(albumService.searchAlbums(page, size, track, album, artist, genre, year));
    }

    @GetMapping("/recommended")
    public ResponseEntity<List<AlbumDto>> getRecommendedAlbums() {
        return ResponseEntity.ok(albumService.getRecommendedAlbums());
    }

    @PostMapping("/standalonetracks")
    public ResponseEntity<List<StandaloneTrack>> getListOfTracksById(@RequestBody List<String> ids) {
        return ResponseEntity.ok(trackService.getListOfTracksById(ids));
    }

    @GetMapping("/tracks/lyrics/{hashId}")
    public ResponseEntity<String> getLyrics(@PathVariable String hashId) {
        Track track = trackRepository.findById(hashId)
                .orElseThrow(() -> new EntityNotFoundException("Track not found with this ID: " + hashId + "."));

        if (track.getLyrics() == null || track.getLyrics().isBlank()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Lyrics not found for track with this ID: " + hashId + ".");
        }

        return ResponseEntity.ok(track.getLyrics());
    }

    @GetMapping("/albumtitles")
    public ResponseEntity<Set<String>> getAlbumTitles() {
        var titles = albumService.getListOfAlbumTitles();
        return ResponseEntity.ok(titles);
    }

    @GetMapping("/albumgenres")
    public ResponseEntity<Set<String>> getAlbumGenres() {
        var genres = albumService.getListOfAlbumGenres();
        return ResponseEntity.ok(genres);
    }

    @GetMapping("/artistnames")
    public ResponseEntity<Set<String>> getArtistNames() {
        var names = artistService.getListOfArtistNames();
        return ResponseEntity.ok(names);
    }

}
