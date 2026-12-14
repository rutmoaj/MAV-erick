package se.yrgo.metadataprovider.service;

import org.springframework.stereotype.Service;
import se.yrgo.metadataprovider.dto.StandaloneTrack;
import se.yrgo.metadataprovider.entity.Track;
import se.yrgo.metadataprovider.repository.TrackRepository;

import java.util.Comparator;
import java.util.List;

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
        if (track.getAlbum() != null && track.getAlbum().getArtist() != null) {
            artistName = track.getAlbum().getArtist().getName();
        }

        return new StandaloneTrack(
                track.getHashId(),
                track.getTitle(),
                track.getTrackNumber(),
                track.getDiscNumber(),
                track.getDurationSeconds(),
                track.getFileUrl(),
                track.getAlbum() != null ? track.getAlbum().getTitle() : null,
                artistName,
                track.getAlbum() != null ? track.getAlbum().getGenre() : null,
                track.getAlbum() != null ? track.getAlbum().getReleaseYear() : null,
                track.getAlbum() != null ? track.getAlbum().getCoverUrl() : null,
                track.getAlbum() != null ? track.getAlbum().getCoverThumbnailUrl() : null
        );
    }

}
