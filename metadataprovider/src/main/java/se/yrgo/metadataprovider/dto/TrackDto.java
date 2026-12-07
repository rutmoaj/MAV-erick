package se.yrgo.metadataprovider.dto;

public record TrackDto(
        String hashId,
        String title,
        int trackNumber,
        int discNumber,
        int durationSeconds,
        String fileUrl) {

}
