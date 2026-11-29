package se.yrgo.datagatherer.metadata_extraction;

import se.yrgo.datagatherer.entity.TrackMetadata;

import java.util.Set;

public record ScanResult(
        Set<TrackMetadata> tracks,
        int totalFiles,
        int cachedFiles,
        int extractedFiles,
        int failedFiles,
        long durationMs
) {}
