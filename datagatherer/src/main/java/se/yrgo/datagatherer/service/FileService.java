package se.yrgo.datagatherer.service;

import jakarta.persistence.EntityNotFoundException;
import net.coobird.thumbnailator.Thumbnails;
import org.springframework.stereotype.Service;
import se.yrgo.datagatherer.repository.TrackMetaDataRepository;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@Service
public class FileService {

    private final TrackMetaDataRepository trackMetaDataRepository;

    private static final Path THUMBNAIL_DIR = Path.of("thumbnails");

    public FileService(TrackMetaDataRepository trackMetaDataRepository) {
        this.trackMetaDataRepository = trackMetaDataRepository;
    }

    public Path getOrGenerateThumbnail(String coverHashId) throws IOException {
        Files.createDirectories(THUMBNAIL_DIR);
        Path thumbnailPath = THUMBNAIL_DIR.resolve(coverHashId + ".jpg");

        if (Files.isRegularFile(thumbnailPath)) {
            return thumbnailPath;
        }

        Path coverPath = getCoverPathById(coverHashId);

        Thumbnails.of(coverPath.toString())
                .width(200)
                .outputQuality(0.9)
                .outputFormat("jpg")
                .toFile(thumbnailPath.toString());

        return thumbnailPath;
    }

    public Path getCoverPathById(String coverHashId) throws FileNotFoundException {
        var metadata = trackMetaDataRepository.findFirstByCoverHashId(coverHashId)
                .orElseThrow(() -> new EntityNotFoundException("No entry for cover: " + coverHashId));

        return validateFile(Path.of(metadata.getCoverPath()));
    }

    public Path getTrackPathById(String trackHashId) throws FileNotFoundException {
        var metadata = trackMetaDataRepository.findById(trackHashId)
                .orElseThrow(() -> new EntityNotFoundException("No entry for track: " + trackHashId));
        return validateFile(Path.of(metadata.getPath()));
    }

    private Path validateFile(Path path) throws FileNotFoundException {
        if (!Files.isRegularFile(path)) {
            throw new FileNotFoundException("File " + path + " not found");
        }
        return path;
    }

}
