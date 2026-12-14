package se.yrgo.metadataprovider.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import se.yrgo.metadataprovider.entity.Artist;

import java.util.Optional;
import java.util.Set;

public interface ArtistRepository extends JpaRepository<Artist, Long> {

    Optional<Artist> findByName(String name);

    @Query("SELECT DISTINCT a.name FROM Artist a WHERE a.name IS NOT NULL")
    Set<String> getAllArtistNames();

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("DELETE FROM Artist ar WHERE NOT EXISTS (SELECT 1 FROM Album a WHERE a.artist = ar)")
    int deleteOrphans();

}
