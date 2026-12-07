package se.yrgo.metadataprovider.service;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestTemplate;
import se.yrgo.metadataprovider.repository.*;
import se.yrgo.metadataprovider.entity.*;
import se.yrgo.metadataprovider.dto.*;

@Service
public class CatalogSyncService {
    private final RestClient restClient;
    private final RestTemplate restTemplate;
    private final TrackRepository trackRepository;
    private final AlbumRepository albumRepository;
    private final ArtistRepository artistRepository;

    public CatalogSyncService(TrackRepository trackRepository, AlbumRepository albumRepository,
            ArtistRepository artistRepository) {
        this.restClient = RestClient.builder().baseUrl("http://localhost:9000").build();
        this.restTemplate = new RestTemplate();
        this.trackRepository = trackRepository;
        this.albumRepository = albumRepository;
        this.artistRepository = artistRepository;
    }

    public void syncFromDataGatherer() {
        ResponseEntity<IncomingTrack[]> response = restTemplate.postForEntity("http://datagatherer:9000/metadata/scan",
                null,
                IncomingTrack[].class);

        IncomingTrack[] incomingTracks = response.getBody();
        if (incomingTracks == null) {
            return;
        }

        for (IncomingTrack dto : incomingTracks) {
            if (trackRepository.existsByHashId(dto.hashId())) {
                continue;
            }
            Artist artist = artistRepository.findByName(dto.artist())
                    .orElseGet(() -> artistRepository.save(new Artist(dto.artist())));
            Album album = albumRepository.findByTitleAndArtist(dto.album(), artist)
                    .orElseGet(() -> {
                        Album a = new Album();
                        a.setTitle(dto.album());
                        a.setArtist(artist);
                        a.setGenre(dto.genre());
                        a.setReleaseYear(parseYear(dto.year()));
                        a.setCoverUrl(dto.coverUrl());
                        return albumRepository.save(a);
                    });

            Track track = new Track();
            track.setHashId(dto.hashId());
            track.setTitle(dto.title());
            track.setTrackNumber(dto.trackNumber());
            track.setDiscNumber(dto.discNumber());
            track.setDurationSeconds(dto.durationSeconds());
            track.setFileSizeBytes(dto.fileSizeBytes());
            track.setFileUrl(dto.fileUrl());
            track.setCoverUrl(dto.coverUrl());
            track.setCoverThumbnailUrl(dto.coverThumbnailUrl());
            track.setLyrics(dto.lyrics());
            track.setAlbum(album);
            trackRepository.save(track);

            album.getTracks().add(track);
            album.setTrackCount(album.getTracks().size());
            albumRepository.save(album);
        }
    }

    public Integer parseYear(String year) {
        if (year == null || year.isBlank()) {
            return null;
        }
        return Integer.valueOf(year.trim());
    }

}
