package se.yrgo.datagatherer.service;

import jakarta.persistence.EntityNotFoundException;
import net.coobird.thumbnailator.Thumbnails;
import org.springframework.stereotype.Service;
import se.yrgo.datagatherer.repository.TrackMetaDataRepository;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;

@Service
public class FileService {

    private final TrackMetaDataRepository trackMetaDataRepository;

    private static final Path THUMBNAIL_DIR = Path.of("thumbnails");

    public FileService(TrackMetaDataRepository trackMetaDataRepository) {
        this.trackMetaDataRepository = trackMetaDataRepository;
    }

    public Path getCoverPathById(String coverHashId) throws FileNotFoundException {
        var metadata = trackMetaDataRepository.findFirstByCoverHashId(coverHashId)
                .orElseThrow(() -> new EntityNotFoundException("No entry for cover: " + coverHashId));

        return validateFileExists(Path.of(metadata.getCoverPath()));
    }

    public Path getTrackPathById(String trackHashId) throws FileNotFoundException {
        var metadata = trackMetaDataRepository.findById(trackHashId)
                .orElseThrow(() -> new EntityNotFoundException("No entry for track: " + trackHashId));
        return validateFileExists(Path.of(metadata.getPath()));
    }

    private Path validateFileExists(Path path) throws FileNotFoundException {
        if (!Files.isRegularFile(path)) {
            throw new FileNotFoundException("File " + path + " not found");
        }
        return path;
    }

    /**
     * Provides a thumbnail for a cover image. If no thumbnail exists, one will be created and saved.
     * @param coverHashId Hash id for the cover
     * @return Path of the thumbnail file
     * @throws IOException If anything goes wrong in the creation of the thumbnail.
     */
    public Path getOrGenerateThumbnail(String coverHashId) throws IOException {
        Files.createDirectories(THUMBNAIL_DIR);
        Path thumbnailPath = THUMBNAIL_DIR.resolve(coverHashId + ".jpg");

        if (Files.isRegularFile(thumbnailPath)) {
            return thumbnailPath;
        }

        Path coverPath = getCoverPathById(coverHashId);
        return generateThumbnail(coverPath, thumbnailPath);
    }

    private Path generateThumbnail(Path coverPath, Path thumbnailPath) throws IOException {
        Path tempFile = Files.createTempFile(THUMBNAIL_DIR, "thumbnail-", ".jpg");

        try {
            Thumbnails.of(coverPath.toFile())
                    .size(200, 200)
                    .outputQuality(0.9)
                    .outputFormat("jpg")
                    .toFile(tempFile.toFile());
            try {
                return Files.move(tempFile, thumbnailPath);
            } catch (FileAlreadyExistsException ex) {
                return thumbnailPath;
            }
        } finally {
            Files.deleteIfExists(tempFile);
        }
    }

}
