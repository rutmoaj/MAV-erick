package se.yrgo.metadataprovider.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import se.yrgo.metadataprovider.dto.IncomingTrack;

@Entity
public class Track {
    @Id
    private String hashId;
    private String title;
    private int trackNumber;
    private int discNumber;
    private int durationSeconds;
    private long fileSizeBytes;
    private String fileUrl;

    @JsonIgnore
    private String lyrics;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnore
    private Album album;

    public Track() {
    }

    public Track(String hashId, String title, int trackNumber, int discNumber, int durationSeconds,
                 long fileSizeBytes, String fileUrl, String lyrics, Album album) {
        this.hashId = hashId;
        this.title = title;
        this.trackNumber = trackNumber;
        this.discNumber = discNumber;
        this.durationSeconds = durationSeconds;
        this.fileSizeBytes = fileSizeBytes;
        this.fileUrl = fileUrl;
        this.lyrics = lyrics;
        this.album = album;

    }

    public static Track of(IncomingTrack dto, Album album) {
        return new Track(
                dto.hashId(),
                dto.title(),
                dto.trackNumber(),
                dto.discNumber(),
                dto.durationSeconds(),
                dto.fileSizeBytes(),
                dto.fileUrl(),
                dto.lyrics(),
                album
        );
    }

    public String getHashId() {
        return hashId;
    }

    public void setHashId(String hashId) {
        this.hashId = hashId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public int getTrackNumber() {
        return trackNumber;
    }

    public void setTrackNumber(int trackNumber) {
        this.trackNumber = trackNumber;
    }

    public int getDiscNumber() {
        return discNumber;
    }

    public void setDiscNumber(int discNumber) {
        this.discNumber = discNumber;
    }

    public int getDurationSeconds() {
        return durationSeconds;
    }

    public void setDurationSeconds(int durationSeconds) {
        this.durationSeconds = durationSeconds;
    }

    public long getFileSizeBytes() {
        return fileSizeBytes;
    }

    public void setFileSizeBytes(long fileSizeBytes) {
        this.fileSizeBytes = fileSizeBytes;
    }

    public Album getAlbum() {
        return album;
    }

    public void setAlbum(Album album) {
        this.album = album;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public String getLyrics() {
        return lyrics;
    }

    public void setLyrics(String lyrics) {
        this.lyrics = lyrics;
    }

}
