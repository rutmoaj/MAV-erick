package se.yrgo.metadataprovider.service;

import org.springframework.stereotype.Service;
import se.yrgo.metadataprovider.repository.ArtistRepository;

import java.util.Set;

@Service
public class ArtistService {

    ArtistRepository artistRepository;

    public ArtistService(ArtistRepository ar) {
        this.artistRepository = ar;
    }

    public Set<String> getListOfArtistNames() {
        return artistRepository.getAllArtistNames();
    }

}
