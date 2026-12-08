package se.yrgo.metadataprovider.controller;

import java.util.List;

import org.apache.catalina.connector.Response;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.persistence.EntityNotFoundException;
import se.yrgo.metadataprovider.dto.AlbumListDto;
import se.yrgo.metadataprovider.dto.StandaloneTrack;
import se.yrgo.metadataprovider.entity.*;
import se.yrgo.metadataprovider.repository.*;
import se.yrgo.metadataprovider.service.AlbumSearchService;
import se.yrgo.metadataprovider.service.CatalogSyncService;
import se.yrgo.metadataprovider.service.TrackService;

@CrossOrigin(origins = "*")
@RestController
public class CatalogController {
    private final CatalogSyncService syncService;
    private final AlbumSearchService albumService;
    private final TrackService trackService;
    private final AlbumRepository albumRepository;
    private final TrackRepository trackRepository;
    private final ArtistRepository artistRepository;

    public CatalogController(CatalogSyncService syncService, AlbumSearchService albumService, TrackService trackService,
            AlbumRepository albumRepository,
            TrackRepository trackRepository, ArtistRepository artistRepository) {
        this.syncService = syncService;
        this.albumService = albumService;
        this.trackService = trackService;
        this.albumRepository = albumRepository;
        this.trackRepository = trackRepository;
        this.artistRepository = artistRepository;
    }

    @PostMapping("/sync")
    public ResponseEntity<String> syncCatalog() {
        try {
            syncService.syncFromDataGatherer();
        } catch (Exception e) {
            throw new RuntimeException("Error while syncing catalog", e);
        }
        return ResponseEntity.ok("Catalog successfully synced.");
    }

    @GetMapping("/albums")
    public ResponseEntity<AlbumListDto> getAlbums(@RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "30") int size) {

        return ResponseEntity.ok(albumService.searchAlbums(page, size));
    }

    @PostMapping("/standalonetracks")
    public ResponseEntity<List<StandaloneTrack>> getListOfTracksById(@RequestBody List<String> ids) {
        return ResponseEntity.ok(trackService.getListOfTracksById(ids));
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
    public ResponseEntity<Page<Artist>> getArtists(@RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name"));
        return ResponseEntity.ok(artistRepository.findAll(pageable));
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

    // @GetMapping("/tracks")
    // public ResponseEntity<Page<Track>> getTracks(@RequestParam(defaultValue = "0") int page,
    //         @RequestParam(defaultValue = "10") int size) {
    //     Pageable pageable = PageRequest.of(page, size, Sort.by("title"));
    //     return ResponseEntity.ok(trackRepository.findAll(pageable));
    // }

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

}
