package se.yrgo.metadataprovider.service;

import java.util.Comparator;
import java.util.List;

import org.springframework.stereotype.Service;

import se.yrgo.metadataprovider.dto.TrackDto;
import se.yrgo.metadataprovider.entity.Album;
import se.yrgo.metadataprovider.entity.Track;
import se.yrgo.metadataprovider.repository.TrackRepository;

@Service
public class TrackService {
    private final TrackRepository trackRepository;

    public TrackService(TrackRepository trackRepository) {
        this.trackRepository = trackRepository;
    }

    public List<TrackDto> getListOfTracksById(List<String> ids) {
        if (ids == null || ids.isEmpty()) {
            return List.of();
        }
        return trackRepository.findAllById(ids).stream()
        .map(this::toTrackDto)
        .sorted(Comparator.comparing(TrackDto::title))
        .toList();
    }

    public TrackDto toTrackDto(Track track) {
        String artistName = null;
        String albumName = null;

        Album album = track.getAlbum();
        if (album != null) {
            albumName = album.getTitle();
            if (album.getArtist() != null) {
                artistName = album.getArtist().getName();
            }
        }
        return new TrackDto(
                track.getHashId(),
                track.getTitle(),
                track.getDurationSeconds(),
                track.getFileUrl(),
                track.getCoverUrl(),
                track.getCoverThumbnailUrl(),
                artistName,
                albumName);
    }

}
