package se.yrgo.metadataprovider.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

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
    private String artist;
    private String genre;
    private String year;
    private String coverUrl;
    private String coverThumbnailUrl;

    @JsonIgnore
    private String lyrics;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnore
    private Album album;

    public Track() {
    }

    public Track(String hashId, String title, int trackNumber, int discNumber, int durationSeconds,
            long fileSizeBytes, String fileUrl, String artist, String genre, String year, String coverUrl,
            String coverThumbnailUrl,
            String lyrics) {
        this.hashId = hashId;
        this.title = title;
        this.trackNumber = trackNumber;
        this.discNumber = discNumber;
        this.durationSeconds = durationSeconds;
        this.fileSizeBytes = fileSizeBytes;
        this.fileUrl = fileUrl;
        this.artist = artist;
        this.genre = genre;
        this.year = year;
        this.coverUrl = coverUrl;
        this.coverThumbnailUrl = coverThumbnailUrl;
        this.lyrics = lyrics;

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

    public String getArtist() {
        return artist;
    }

    public void setArtist(String artist) {
        this.artist = artist;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

    public String getCoverUrl() {
        return coverUrl;
    }

    public void setCoverUrl(String coverUrl) {
        this.coverUrl = coverUrl;
    }

    public String getCoverThumbnailUrl() {
        return coverThumbnailUrl;
    }

    public void setCoverThumbnailUrl(String coverThumbnailUrl) {
        this.coverThumbnailUrl = coverThumbnailUrl;
    }

    public String getLyrics() {
        return lyrics;
    }

    public void setLyrics(String lyrics) {
        this.lyrics = lyrics;
    }

}
