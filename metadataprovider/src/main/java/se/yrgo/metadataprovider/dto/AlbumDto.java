package se.yrgo.metadataprovider.dto;

public record AlbumDto(
        Long id,
        String title,
        String artist,
        String genre,
        int releaseYear) {
}
