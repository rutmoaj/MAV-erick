package se.yrgo.metadataprovider.dto;

public record IncomingTrack(
        String hashId,
        String title,
        String artist,
        String genre,
        String lyrics,
        String album,
        String year,
        int trackNumber,
        int discNumber,
        int durationSeconds,
        long fileSizeBytes,
        String fileUrl,
        String coverUrl,
        String coverThumbnailUrl) {

}
