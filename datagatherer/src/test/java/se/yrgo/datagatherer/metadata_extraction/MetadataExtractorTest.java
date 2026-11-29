package se.yrgo.datagatherer.metadata_extraction;
import org.junit.jupiter.api.Test;
import se.yrgo.datagatherer.entity.TrackMetadata;
import se.yrgo.datagatherer.service.MetadataService;

import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

public class MetadataExtractorTest {

    @Test
    public void testExtractWithoutFailedFiles() {
        ScanResult result = MetadataExtractor.scanAllTracks();
        assertEquals(0, result.failedFiles());
    }

    @Test
    public void testExtractWithCache() {
        ScanResult result = MetadataExtractor.scanAllTracks();

        assertEquals(0, result.cachedFiles());

        Map<String, TrackMetadata> cache = result.tracks().stream()
                .collect(Collectors.toMap(TrackMetadata::getPath, Function.identity()));

        ScanResult cachedResult = MetadataExtractor.scanAllTracks(cache);

        assertEquals(cachedResult.cachedFiles(), cachedResult.totalFiles());
    }

    @Test
    public void testExtractWithHalfCache() {
        ScanResult initialResult = MetadataExtractor.scanAllTracks();
        assertEquals(0, initialResult.cachedFiles());

        int half = initialResult.totalFiles() / 2;

        Map<String, TrackMetadata> cache = initialResult.tracks()
                .stream()
                .limit(half)
                .collect(Collectors.toMap(
                        TrackMetadata::getPath,
                        Function.identity()
                ));

        ScanResult cachedResult = MetadataExtractor.scanAllTracks(cache);

        assertEquals(initialResult.totalFiles(), cachedResult.totalFiles());

        assertEquals(half, cachedResult.cachedFiles(),
                "Half the files should be retrieved from cache");

        assertEquals(initialResult.totalFiles() - half, cachedResult.extractedFiles(),
                "The remaining files should be extracted");

        assertEquals(0, cachedResult.failedFiles(),
                "No files should fail during scanning");

        assertEquals(initialResult.totalFiles(),
                cachedResult.cachedFiles() + cachedResult.extractedFiles() + cachedResult.failedFiles());
    }



}
