package se.yrgo.datagatherer.service;

import org.springframework.stereotype.Service;
import se.yrgo.datagatherer.entity.TrackMetadata;
import se.yrgo.datagatherer.metadata_extraction.MetadataExtractor;
import se.yrgo.datagatherer.metadata_extraction.ScanResult;

import java.util.Set;
import java.util.concurrent.atomic.AtomicBoolean;

@Service
public class ScanService {

    MetadataService metadataService;
    private final AtomicBoolean scanning = new AtomicBoolean(false);

    public ScanService(MetadataService metadataService) {
        this.metadataService = metadataService;
    }

    public Set<TrackMetadata> scanAllTracks(boolean useCache) {
        if (!scanning.compareAndSet(false, true)) {
            throw new IllegalStateException("A scan is already in progress.");
        }
        try {
            ScanResult scanResult;
            if (useCache) {
                scanResult = MetadataExtractor.extractMetadataFromAllTracks(metadataService.getCachedMetadataAsMap());
            } else {
                scanResult = MetadataExtractor.extractMetadataFromAllTracks();
            }

            scanResult.printScanLog();
            Set<TrackMetadata> tracks = scanResult.tracks();

            metadataService.persist(tracks);

            return tracks;
        } finally {
            scanning.set(false);
        }
    }

}
