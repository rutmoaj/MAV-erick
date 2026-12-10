package se.yrgo.metadataprovider.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import se.yrgo.metadataprovider.entity.Album;
import se.yrgo.metadataprovider.entity.Artist;

public interface AlbumRepository extends JpaRepository<Album, Long>, JpaSpecificationExecutor<Album> {
    Optional<Album> findByTitleAndArtist(String title, Artist artist);

    Optional<Album> findByTitle(String title);

    Optional<Album> findByGenre(String genre);

    @Query("SELECT a FROM Album a WHERE a.isRecommended = true")
    List<Album> findRecommendedAlbums(Sort sort);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("DELETE FROM Album a WHERE NOT EXISTS (SELECT 1 FROM Track t WHERE t.album = a)")
    int deleteOrphans();
}
