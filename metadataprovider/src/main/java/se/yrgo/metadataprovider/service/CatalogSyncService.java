package se.yrgo.metadataprovider.service;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import se.yrgo.metadataprovider.dto.IncomingTrack;
import se.yrgo.metadataprovider.entity.Album;
import se.yrgo.metadataprovider.entity.Artist;
import se.yrgo.metadataprovider.entity.Track;
import se.yrgo.metadataprovider.repository.AlbumRepository;
import se.yrgo.metadataprovider.repository.ArtistRepository;
import se.yrgo.metadataprovider.repository.TrackRepository;

import java.util.*;

@Service
public class CatalogSyncService {
    private final RestClient restClient;
    private final TrackRepository trackRepository;
    private final AlbumRepository albumRepository;
    private final ArtistRepository artistRepository;

    public CatalogSyncService(TrackRepository trackRepository, AlbumRepository albumRepository,
            ArtistRepository artistRepository) {
        this.restClient = RestClient.builder().baseUrl("http://datagatherer:9000").build();
        this.trackRepository = trackRepository;
        this.albumRepository = albumRepository;
        this.artistRepository = artistRepository;
    }

    private static final Set<String> RECOMMENDED_TITLES = Set.of(
            "nutty",
            "the boatman’s call",
            "fuzzy",
            "dying is your latest fashion",
            "moonlight sonata",
            "riot!",
            "brand new eyes",
            "all we know is falling",
            "meteora",
            "the downward spiral",
            "who's next");

    private boolean isRecommendedTitle(String title) {
        if (title == null) {
            return false;
        }
        return RECOMMENDED_TITLES.contains(title.toLowerCase());
    }

    private record AlbumKey(String title, Long artistId) {
    }

    @Transactional
    public void syncFromDataGatherer() {
        IncomingTrack[] incoming = restClient.post().uri("/metadata/scan").retrieve().body(IncomingTrack[].class);
        if (incoming == null || incoming.length == 0) {
            return;
        }

        System.out.println("Beginning sync of tracks, albums and artists");
        long start = System.currentTimeMillis();

        Set<String> knownTracks = trackRepository.findAllHashIds();

        Map<String, Artist> artists = new HashMap<>();
        for (Artist a : artistRepository.findAll()) {
            artists.putIfAbsent(a.getName(), a);
        }

        // This is a pain in the ass.
        // Since there is no Album ID from data-gatherer, the only way to identify an
        // album is the title + artist id.
        Map<AlbumKey, Album> albums = new HashMap<>();
        for (Album a : albumRepository.findAll()) {
            albums.putIfAbsent(new AlbumKey(a.getTitle(), a.getArtist().getId()), a);
        }

        List<Track> tracksToPersist = new ArrayList<>();
        Set<String> foundTracks = new HashSet<>();

        for (IncomingTrack dto : incoming) {
            foundTracks.add(dto.hashId());
            if (knownTracks.contains(dto.hashId())) {
                continue;
            }
            Artist artist = artists.computeIfAbsent(dto.artist(),
                    n -> artistRepository.save(new Artist(n)));

            Album album = albums.computeIfAbsent(new AlbumKey(dto.album(), artist.getId()), k -> {
                Album newAlbum = Album.of(dto, artist);
                if (isRecommendedTitle(dto.album())) {
                    newAlbum.setRecommended(true);
                }
                return albumRepository.save(newAlbum);
            });

            Track track = Track.of(dto, album);
            tracksToPersist.add(track);

            // Persist in 500 track chunks. Since we have like 4000 tracks, this is only 8
            // persists.
            if (tracksToPersist.size() >= 500) {
                trackRepository.saveAll(tracksToPersist);
                tracksToPersist.clear();
            }

        }

        Set<String> staleEntries = new HashSet<>(knownTracks);
        staleEntries.removeAll(foundTracks);

        if (!staleEntries.isEmpty()) {
            trackRepository.deleteAllByIdInBatch(staleEntries);
        }

        trackRepository.saveAll(tracksToPersist);
        albumRepository.deleteOrphans();
        artistRepository.deleteOrphans();

        long end = System.currentTimeMillis();
        long duration = end - start;
        String timeString = duration > 1000 ? (duration / 1000) + " seconds" : duration + " milliseconds";
        System.out.println("Done in " + timeString);
    }

}
