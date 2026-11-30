package se.yrgo.metadataprovider.controller;

import java.util.*;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.persistence.EntityNotFoundException;
import se.yrgo.metadataprovider.entity.*;
import se.yrgo.metadataprovider.repository.*;
import se.yrgo.metadataprovider.service.CatalogSyncService;

@RestController
public class CatalogController {
    private final CatalogSyncService syncService;
    private final AlbumRepository albumRepository;
    private final TrackRepository trackRepository;
    private final ArtistRepository artistRepository;

    public CatalogController(CatalogSyncService syncService, AlbumRepository albumRepository,
            TrackRepository trackRepository, ArtistRepository artistRepository) {
        this.syncService = syncService;
        this.albumRepository = albumRepository;
        this.trackRepository = trackRepository;
        this.artistRepository = artistRepository;
    }

    @PostMapping("/sync")
    public ResponseEntity<String> syncCatalog() {
        syncService.syncFromDataGatherer();
        return ResponseEntity.ok("Catalog successfully synced.");
    }

    @GetMapping("/albums")
    public ResponseEntity<List<Album>> getAlbums() {
        return ResponseEntity.ok(albumRepository.findAll());
    }

    @GetMapping("/albums/{id}")
    public ResponseEntity<Album> getAlbumById(@PathVariable Long id) {
        return albumRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new EntityNotFoundException("Album not found with this ID: " + id + "."));
    }

    @GetMapping("/albums/search")
    public ResponseEntity<Album> getAlbumByName(@RequestParam(required = false) String title) {
        if (title == null || title.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        return albumRepository.findByTitle(title)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new EntityNotFoundException("Album not found with this title: " + title + "."));
    }

    @GetMapping("/artists")
    public ResponseEntity<List<Artist>> getArtists() {
        return ResponseEntity.ok(artistRepository.findAll());
    }

    @GetMapping("/artists/{id}")
    public ResponseEntity<Artist> getArtistById(@PathVariable Long id) {
        return artistRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new EntityNotFoundException("Artist not found with this ID: " + id + "."));
    }

    @GetMapping("/artists/search")
    public ResponseEntity<Artist> getArtistByName(@RequestParam(required = false) String name) {
        if (name == null || name.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        return artistRepository.findByName(name)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new EntityNotFoundException("Artist not found with this name: " + name + "."));
    }

    @GetMapping("/tracks")
    public ResponseEntity<List<Track>> getTracks() {
        return ResponseEntity.ok(trackRepository.findAll());
    }

    @GetMapping("/tracks/{hashId}")
    public ResponseEntity<Track> getTrackById(@PathVariable String hashId) {
        return trackRepository.findById(hashId)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new EntityNotFoundException("Track not found with this ID: " + hashId + "."));

    }

    @GetMapping("/tracks/search")
    public ResponseEntity<Track> getTrackByName(@RequestParam(required = false) String title) {
        if (title == null || title.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        return trackRepository.findByTitle(title)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new EntityNotFoundException("Track not found with this title: " + title + "."));
    }

    @GetMapping("/tracks/{hashId}/lyrics")
    public ResponseEntity<String> getLyrics(@PathVariable String hashId) {
        Track track = trackRepository.findById(hashId)
                .orElseThrow(() -> new EntityNotFoundException("Track not found with this ID: " + hashId + "."));

        if (track.getLyrics() == null || track.getLyrics().isBlank()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Lyrics not found for track with this ID: " + hashId + ".");
        }

        return ResponseEntity.ok(track.getLyrics());
    }

}
