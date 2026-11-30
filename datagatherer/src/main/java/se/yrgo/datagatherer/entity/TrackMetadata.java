package se.yrgo.datagatherer.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
public class TrackMetadata {
    @Id
    String hashId;
    String path;

    String title;
    String artist;
    String genre;
    String album;
    String lyrics;
    String year;

    int trackNumber;
    int discNumber;
    int durationSeconds;
    long fileSizeBytes;
    long lastModified;
    String coverHashId;
    String coverPath;

    public TrackMetadata() {
    }

    public TrackMetadata(
            String hashId,
            String path,
            String title,
            String artist,
            String genre,
            String album,
            String lyrics,
            String year,
            int trackNumber,
            int discNumber,
            int durationSeconds,
            long fileSizeBytes,
            long lastModified,
            String coverHashId,
            String coverPath
    ) {
        this.hashId = hashId;
        this.path = path;
        this.title = title;
        this.artist = artist;
        this.genre = genre;
        this.album = album;
        this.lyrics = lyrics;
        this.year = year;
        this.trackNumber = trackNumber;
        this.discNumber = discNumber;
        this.durationSeconds = durationSeconds;
        this.fileSizeBytes = fileSizeBytes;
        this.lastModified = lastModified;
        this.coverHashId = coverHashId;
        this.coverPath = coverPath;
    }

}

