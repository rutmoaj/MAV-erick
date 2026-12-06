package se.yrgo.metadataprovider.service;

import java.util.List;

import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import se.yrgo.metadataprovider.dto.*;
import se.yrgo.metadataprovider.entity.Album;
import se.yrgo.metadataprovider.repository.AlbumRepository;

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

    public AlbumListDto searchAlbums(int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size, ALBUM_SORT);
        Page<Album> albumPage = albumRepository.findAll(pageable);
        return mapFromDto(albumPage);
    }

    public AlbumListDto mapFromDto(Page<Album> page) {
        List<AlbumDto> results = page.getContent().stream()
                .map(album -> new AlbumDto(album.getId(), album.getTitle(), album.getArtist().getName(),
                        album.getGenre(),
                        album.getReleaseYear()))
                .toList();

        return new AlbumListDto(
                page.getNumber() + 1,
                page.getSize(),
                page.getTotalPages(),
                page.getTotalElements(),
                results);
    }
}
