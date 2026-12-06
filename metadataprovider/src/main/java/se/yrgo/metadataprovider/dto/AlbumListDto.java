package se.yrgo.metadataprovider.dto;

import java.util.List;

public record AlbumListDto(
        int page,
        int pageSize,
        int totalPages,
        long totalResults,
        List<AlbumDto> results) {

}
