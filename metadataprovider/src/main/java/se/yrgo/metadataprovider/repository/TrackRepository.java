package se.yrgo.metadataprovider.repository;

import java.util.Optional;
import java.util.Set;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.data.jpa.repository.Query;
import se.yrgo.metadataprovider.entity.Track;

public interface TrackRepository extends JpaRepository<Track, String> {
    boolean existsByHashId(String hashId);

     Optional<Track> findByTitle(String title);

     @Query("SELECT t.hashId FROM Track t")
     Set<String> findAllHashIds();

    // Optional<Track> findByArtist(String artist);
}
