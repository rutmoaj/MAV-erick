package se.yrgo.metadataprovider.service;

import java.util.Comparator;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import se.yrgo.metadataprovider.dto.*;
import se.yrgo.metadataprovider.entity.*;
import se.yrgo.metadataprovider.repository.AlbumRepository;
import se.yrgo.metadataprovider.specification.AlbumSpecification;

@Service
public class AlbumSearchService {
        private final AlbumRepository albumRepository;

        private static final Sort ALBUM_SORT = Sort.by(
                        Sort.Order.asc("artist.name").ignoreCase(),
                        Sort.Order.asc("releaseYear").nullsLast(),
                        Sort.Order.asc("title").ignoreCase(),
                        Sort.Order.asc("id"));

        public AlbumSearchService(AlbumRepository albumRepository) {
                this.albumRepository = albumRepository;
        }

        public List<AlbumDto> getRecommendedAlbums() {
                return albumRepository.findRecommendedAlbums(ALBUM_SORT).stream()
                                .map(AlbumSearchService::toAlbumDto)
                                .toList();
        }

        private static boolean hasText(String value) {
                return value != null && !value.isBlank();
        }

        public AlbumListDto searchAlbums(int page, int size, String track, String album, String artist, String genre,
                        String year) {
                Pageable pageable = PageRequest.of(page - 1, size, ALBUM_SORT);

                Specification<Album> spec = Specification.unrestricted();
                if (hasText(track)) {
                        spec = spec.and(AlbumSpecification.hasTrackTitle(track));
                }
                if (hasText(album)) {
                        spec = spec.and(AlbumSpecification.hasTitle(album));
                }
                if (hasText(artist)) {
                        spec = spec.and(AlbumSpecification.hasArtistName(artist));
                }
                if (hasText(genre)) {
                        spec = spec.and(AlbumSpecification.hasGenre(genre));
                }
                if (hasText(year)) {
                        spec = spec.and(AlbumSpecification.hasYear(year));
                }

                Page<Album> albumPage = albumRepository.findAll(spec, pageable);
                return mapToDto(albumPage);
        }

        private AlbumListDto mapToDto(Page<Album> page) {
                List<AlbumDto> results = page.getContent().stream()
                                .map(AlbumSearchService::toAlbumDto)
                                .toList();

                return new AlbumListDto(
                                page.getNumber() + 1,
                                page.getSize(),
                                page.getTotalPages(),
                                page.getTotalElements(),
                                results);
        }

        private static AlbumDto toAlbumDto(Album album) {
                return new AlbumDto(album.getId(),
                                album.getTitle(),
                                album.getArtist().getName(),
                                album.getGenre(),
                                String.valueOf(album.getReleaseYear()),
                                album.getCoverUrl(),
                                album.getCoverThumbnailUrl(),
                                album.getTracks().stream()
                                                .sorted(Comparator.comparing(Track::getDiscNumber)
                                                                .thenComparing(Track::getTrackNumber))
                                                .map(AlbumSearchService::toTrackDto)
                                                .toList());
        }

        private static TrackDto toTrackDto(Track track) {
                return new TrackDto(track.getHashId(),
                                track.getTitle(),
                                track.getTrackNumber(),
                                track.getDiscNumber(),
                                track.getDurationSeconds(),
                                track.getFileUrl());
        }

}
