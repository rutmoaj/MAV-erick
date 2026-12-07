package se.yrgo.metadataprovider.dto;

import java.util.List;

public record AlbumDto(
        Long id,
        String title,
        String artist,
        String genre,
        String year,
        String coverUrl,
        String coverThumbnailUrl,
        List<TrackDto> tracks) {
}
