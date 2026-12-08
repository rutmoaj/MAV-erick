package se.yrgo.metadataprovider.specification;

import org.springframework.data.jpa.domain.Specification;

import se.yrgo.metadataprovider.entity.Album;

public class AlbumSpecification {

    public static Specification<Album> hasTrackTitle(String trackTitle) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.like(root.join("tracks").get("title"),
                "%" + trackTitle + "%");
    }

    public static Specification<Album> hasTitle(String title) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.like(root.get("title"), "%" + title + "%");
    }

    public static Specification<Album> hasArtistName(String name) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.like(root.get("artist").get("name"), "%" + name + "%");
    }

    public static Specification<Album> hasGenre(String genre) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.like(root.get("genre"), "%" + genre + "%");
    }

    public static Specification<Album> hasYear(String year) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.equal(root.get("releaseYear"), Integer.valueOf(year));
    }

}
