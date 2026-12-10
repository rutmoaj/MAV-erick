package se.yrgo.metadataprovider.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import se.yrgo.metadataprovider.entity.Artist;

public interface ArtistRepository extends JpaRepository<Artist, Long>{

    Optional<Artist> findByName(String name);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("DELETE FROM Artist ar WHERE NOT EXISTS (SELECT 1 FROM Album a WHERE a.artist = ar)")
    int deleteOrphans();
    
}
