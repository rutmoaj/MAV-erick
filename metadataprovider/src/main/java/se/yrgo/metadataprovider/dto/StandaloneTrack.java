package se.yrgo.metadataprovider.dto;

public record StandaloneTrack(
        String hashId,
        String title,
        int trackNumber,
        int discNumber,
        int durationSeconds,
        String fileUrl,
        String album,
        String artist,
        String genre,
        String year,
        String coverUrl,
        String coverThumbnailUrl) {

}
