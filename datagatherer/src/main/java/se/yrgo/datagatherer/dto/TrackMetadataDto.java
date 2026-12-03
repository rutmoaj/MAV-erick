package se.yrgo.datagatherer.dto;
import se.yrgo.datagatherer.DatagathererApplication;
import se.yrgo.datagatherer.entity.TrackMetadata;


public record TrackMetadataDto(
        String hashId,
        String title,
        String artist,
        String genre,
        String album,
        String year,
        String lyrics,
        int trackNumber,
        int discNumber,
        int durationSeconds,
        long fileSizeBytes,
        String fileUrl,
        String coverUrl,
        String coverThumbnailUrl
) {
    public static TrackMetadataDto createDto(TrackMetadata t) {

        return new TrackMetadataDto(
                t.getHashId(),
                t.getTitle(),
                t.getArtist(),
                t.getGenre(),
                t.getAlbum(),
                t.getYear(),
                t.getLyrics(),
                t.getTrackNumber(),
                t.getDiscNumber(),
                t.getDurationSeconds(),
                t.getFileSizeBytes(),
                DatagathererApplication.serverUrl + "/files/track/" + t.getHashId(),
                t.getCoverHashId() != null ? DatagathererApplication.serverUrl + "/files/cover/" + t.getCoverHashId() : null,
                t.getCoverHashId() != null ?DatagathererApplication.serverUrl + "/files/thumbnail/" + t.getCoverHashId() : null
        );
    }

}