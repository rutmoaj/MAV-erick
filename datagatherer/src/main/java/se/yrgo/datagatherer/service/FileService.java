package se.yrgo.datagatherer.service;

import jakarta.persistence.EntityNotFoundException;
import net.coobird.thumbnailator.Thumbnails;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import se.yrgo.datagatherer.repository.TrackMetaDataRepository;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Service
public class FileService {

    TrackMetaDataRepository trackMetaDataRepository;

    private static final Path THUMBNAIL_DIR = Path.of("thumbnails");

    public FileService(TrackMetaDataRepository trackMetaDataRepository) {
        this.trackMetaDataRepository = trackMetaDataRepository;
    }

    public String getOrGenerateThumbnail(String coverHashId) throws IOException {
        if(!Files.isDirectory(THUMBNAIL_DIR)) {
            Files.createDirectory(THUMBNAIL_DIR);
        }

        String thumbnailPath = THUMBNAIL_DIR + "/"  + coverHashId + ".jpg";

        if(!thumbnailFileExists(coverHashId)){
            String coverPath = getCoverPathById(coverHashId);
            if(Files.notExists(Path.of(coverPath))){
                throw new FileNotFoundException();
            }

            Thumbnails.of(coverPath)
                    .width(200)
                    .outputQuality(0.9)
                    .outputFormat("jpg")
                    .toFile(thumbnailPath);

        }

        return thumbnailPath;
    }

    private boolean thumbnailFileExists(String hashId){
        return Files.isRegularFile(Path.of(THUMBNAIL_DIR + "/" + hashId + ".jpg"));
    }

    public String getCoverPathById(String coverHashId) {
        var metadata = trackMetaDataRepository.findFirstByCoverHashId(coverHashId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        return metadata.getCoverPath();
    }

    public String getTrackPathById(String trackHashId) {
        var metadata = trackMetaDataRepository.findById(trackHashId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        return metadata.getPath();
    }

}
