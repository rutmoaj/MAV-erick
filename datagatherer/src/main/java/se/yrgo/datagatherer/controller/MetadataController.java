package se.yrgo.datagatherer.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import se.yrgo.datagatherer.dto.TrackMetadataDto;
import se.yrgo.datagatherer.entity.TrackMetadata;
import se.yrgo.datagatherer.metadata_extraction.MetadataExtractor;
import se.yrgo.datagatherer.metadata_extraction.ScanResult;
import se.yrgo.datagatherer.service.MetadataService;
import se.yrgo.datagatherer.service.ScanService;

import java.util.List;
import java.util.Set;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/metadata")
public class MetadataController {

    MetadataService metadataService;
    ScanService scanService;

    public MetadataController(MetadataService metadataService,  ScanService scanService) {
        this.metadataService = metadataService;
        this.scanService = scanService;
    }

    @PostMapping("/scan")
    public ResponseEntity<List<TrackMetadataDto>> generateMetadata() {

        Set<TrackMetadata> tracks = scanService.scanAllTracks(true);

        return ResponseEntity.ok(tracks.stream()
                        .map(TrackMetadataDto::createDto)
                        .toList());
    }

    @PostMapping("/scan/nocache")
    public ResponseEntity<List<TrackMetadataDto>> generateMetadataNoCache() {

        Set<TrackMetadata> tracks = scanService.scanAllTracks(false);

        return ResponseEntity.ok(tracks.stream()
                .map(TrackMetadataDto::createDto)
                .toList());
    }

    @GetMapping
    public ResponseEntity<List<TrackMetadataDto>> getCachedTrackMetadata() {
        var tracks =  metadataService.getCachedMetadata().stream()
                .map(TrackMetadataDto::createDto).toList();

        return ResponseEntity.ok(tracks);
    }

}
