package se.yrgo.metadataprovider.entity;

import jakarta.persistence.*;
import se.yrgo.metadataprovider.dto.IncomingTrack;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Album {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    @ManyToOne
    private Artist artist;
    private String releaseYear;
    private String genre;
    private String coverUrl;
    private String coverThumbnailUrl;
    private boolean isRecommended;

    @OneToMany(mappedBy = "album")
    private List<Track> tracks = new ArrayList<>();

    public Album() {
    }

    public Album(String title, Artist artist, String releaseYear, String genre, String coverUrl,
                 String coverThumbnailUrl, boolean isRecommended) {
        this.title = title;
        this.artist = artist;
        this.releaseYear = releaseYear;
        this.genre = genre;
        this.coverUrl = coverUrl;
        this.coverThumbnailUrl = coverThumbnailUrl;
        this.isRecommended = isRecommended;

    }

    public static Album of(IncomingTrack dto, Artist artist) {
        return new Album(
                dto.album(),
                artist,
                dto.year(),
                dto.genre(),
                dto.coverUrl(),
                dto.coverThumbnailUrl(),
                false);
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Artist getArtist() {
        return artist;
    }

    public void setArtist(Artist artist) {
        this.artist = artist;
    }

    public String getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(String releaseYear) {
        this.releaseYear = releaseYear;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public String getCoverUrl() {
        return coverUrl;
    }

    public void setCoverUrl(String coverHashId) {
        this.coverUrl = coverHashId;
    }

    public String getCoverThumbnailUrl() {
        return coverThumbnailUrl;
    }

    public void setCoverThumbnailUrl(String coverThumbnailUrl) {
        this.coverThumbnailUrl = coverThumbnailUrl;
    }

    public List<Track> getTracks() {
        return tracks;
    }

    public void setTracks(List<Track> tracks) {
        this.tracks = tracks;
    }

    public boolean isRecommended() {
        return isRecommended;
    }

    public void setRecommended(boolean isRecommended) {
        this.isRecommended = isRecommended;
    }

}
