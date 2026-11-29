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
) {

    public void printScanLog() {
        String timeTaken = durationMs() > 1000 ?
                (durationMs() / 1000d) + " seconds"
                : durationMs() + " milliseconds";

        System.out.printf("""
                ######################
                Scanned files: %d,
                Cached files: %d,
                Extracted files: %d,
                Failed files: %d,
                Time taken: %s
                ######################%n
                """,
                totalFiles(),
                cachedFiles(),
                extractedFiles(),
                failedFiles(),
                timeTaken);
    }
}
