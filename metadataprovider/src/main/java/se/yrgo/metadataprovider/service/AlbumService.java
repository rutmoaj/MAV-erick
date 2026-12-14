package se.yrgo.metadataprovider.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import se.yrgo.metadataprovider.dto.AlbumDto;
import se.yrgo.metadataprovider.dto.AlbumListDto;
import se.yrgo.metadataprovider.dto.TrackDto;
import se.yrgo.metadataprovider.entity.Album;
import se.yrgo.metadataprovider.entity.Track;
import se.yrgo.metadataprovider.repository.AlbumRepository;
import se.yrgo.metadataprovider.specification.AlbumSpecification;

import java.util.Comparator;
import java.util.List;
import java.util.Set;

@Service
public class AlbumService {
    private final AlbumRepository albumRepository;

    private static final Sort ALBUM_SORT = Sort.by(
            Sort.Order.asc("artist.name").ignoreCase(),
            Sort.Order.asc("releaseYear").nullsLast(),
            Sort.Order.asc("title").ignoreCase(),
            Sort.Order.asc("id"));

    public AlbumService(AlbumRepository albumRepository) {
        this.albumRepository = albumRepository;
    }

    public List<AlbumDto> getRecommendedAlbums() {
        return albumRepository.findRecommendedAlbums(ALBUM_SORT).stream()
                .map(AlbumService::toAlbumDto)
                .toList();
    }

    public Set<String> getListOfAlbumTitles() {
        return albumRepository.getAllAlbumTitles();
    }

    public Set<String> getListOfAlbumGenres() {
        return albumRepository.getAllAlbumGenres();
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
                .map(AlbumService::toAlbumDto)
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
                        .map(AlbumService::toTrackDto)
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
