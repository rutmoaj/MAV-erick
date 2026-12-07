package se.yrgo.metadataprovider.service;

import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import se.yrgo.metadataprovider.dto.StandaloneTrack;
import se.yrgo.metadataprovider.entity.*;
import se.yrgo.metadataprovider.repository.TrackRepository;

@Service
public class TrackService {
    private final TrackRepository trackRepository;

    public TrackService(TrackRepository trackRepository) {
        this.trackRepository = trackRepository;
    }

    public List<StandaloneTrack> getListOfTracksById(List<String> ids) {
        if (ids == null || ids.isEmpty()) {
            return List.of();
        }
        return trackRepository.findAllById(ids).stream()
                .map(this::toTrackDto)
                .sorted(Comparator.comparing(StandaloneTrack::title))
                .toList();
    }

    public StandaloneTrack toTrackDto(Track track) {
        String artistName = null;
        String albumName = null;

        Album album = track.getAlbum();
        if (album != null) {
            albumName = album.getTitle();
            if (album.getArtist() != null) {
                artistName = album.getArtist().getName();
            }
        }
        return new StandaloneTrack(
                track.getHashId(),
                track.getTitle(),
                track.getTrackNumber(),
                track.getDiscNumber(),
                track.getDurationSeconds(),
                track.getFileUrl(),
                albumName,
                artistName,
                track.getGenre(),
                track.getYear(),
                track.getCoverUrl(),
                track.getCoverThumbnailUrl());
    }

}
