package se.yrgo.metadataprovider.dto;

public record TrackDto(
        String hashId,
        String title,
        int durationSeconds,
        String fileUrl,
        String coverUrl,
        String coverThumbnailUrl,
        String artistName,
        String albumName) {

}
