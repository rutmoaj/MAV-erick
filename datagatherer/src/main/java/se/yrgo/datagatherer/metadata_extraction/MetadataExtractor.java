package se.yrgo.datagatherer.metadata_extraction;

import org.jaudiotagger.audio.AudioFile;
import org.jaudiotagger.audio.AudioFileIO;
import org.jaudiotagger.tag.FieldKey;
import org.jaudiotagger.tag.Tag;
import se.yrgo.datagatherer.entity.TrackMetadata;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.attribute.BasicFileAttributes;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.LongAdder;
import java.util.stream.Stream;

public class MetadataExtractor {

    public record Cover(String hashId, String path) {
    }

    private static final Path MUSIC_DIR = Path.of("music");
    private static final Path DEFAULT_MUSIC_DIR = Path.of("default_music");
    private static final List<String> SUPPORTED_AUDIO_EXTENSIONS = List.of("opus", "flac", "ogg");
    private static final List<String> SUPPORTED_IMAGE_EXTENSIONS = List.of("jpg", "jpeg", "png");

    /**
     * Scans the MUSIC_DIR for any audio files defined in SUPPORTED_AUDIO_EXTENSIONS.
     * @return List<Path> containing the audio paths.
     */
    private static List<Path> scanDirectoryForSongs(Path path) {
        try (Stream<Path> s = Files.walk(path)) {
            return s.filter(Files::isRegularFile)
                    .filter(p -> SUPPORTED_AUDIO_EXTENSIONS.stream().anyMatch(p.getFileName().toString().toLowerCase()::endsWith))
                    .toList();
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    /**
     * Extract metadata from all audio files in MUSIC_DIR.
     * @return ScanResult record containing all results as well as information about the scan.
     */
    public static ScanResult extractMetadataFromAllTracks(){
        return extractMetadataFromAllTracks(Map.of());
    }

    /**
     * Extract metadata from all audio files in MUSIC_DIR, using a cache to skip extraction for files already cached.
     * @return ScanResult record containing all results as well as information about the scan.
     */
    public static ScanResult extractMetadataFromAllTracks(Map<String, TrackMetadata> cached) {
        List<Path> files = new ArrayList<>(scanDirectoryForSongs(MUSIC_DIR));
        files.addAll(scanDirectoryForSongs(DEFAULT_MUSIC_DIR));

        int totalFiles = files.size();

        Map<String, Cover> coverPaths = new ConcurrentHashMap<>();
        Set<TrackMetadata> tracks = ConcurrentHashMap.newKeySet();

        var extractedFiles = new LongAdder();
        var failedFiles = new LongAdder();
        long startTime = System.currentTimeMillis();

        files.parallelStream().forEach(file -> {
            try {
                TrackMetadata trackMetadata = cached.get(file.toString());

                long size = Files.size(file);
                long modifiedTime = Files.getLastModifiedTime(file).toMillis();

                if (trackMetadata == null
                        || trackMetadata.getFileSizeBytes() != size
                        || trackMetadata.getLastModified() != modifiedTime) {
                    extractedFiles.increment();
                    trackMetadata = extractMetaFromFile(file, coverPaths);
                }

                tracks.add(trackMetadata);
            } catch (Exception e) {
                failedFiles.increment();
                System.err.println("Failed to scan " + file + ": " + e.getMessage());
            }
        });

        long endTime = System.currentTimeMillis();
        return new ScanResult(
                tracks,
                totalFiles,
                totalFiles - extractedFiles.intValue(),
                extractedFiles.intValue(),
                failedFiles.intValue(),
                endTime - startTime
        );
    }


    /**
     * Extract metadata from a single file
     * @param path Path of the file
     * @param covers A map of covers, to prevent hashing a cover if its already been hashed
     * @return a TrackMetadata object
     * @throws IOException as well as Exceptions linked to JAudioTagger
     */
    public static TrackMetadata extractMetaFromFile(Path path, Map<String, Cover> covers) throws Exception {
        AudioFile audioFile = AudioFileIO.read(path.toFile());
        Tag tag = audioFile.getTag();

        int discNumber = tag.getFirst(FieldKey.DISC_NO).isEmpty() ? 1 :
                parseNumber(tag.getFirst(FieldKey.DISC_NO));

        Cover cover = resolveCover(path, covers);

        return new TrackMetadata(
                createHashId(path),
                path.toString(),
                tag.getFirst(FieldKey.TITLE),
                tag.getFirst(FieldKey.ARTIST),
                tag.getFirst(FieldKey.GENRE),
                tag.getFirst(FieldKey.ALBUM),
                tag.getFirst(FieldKey.LYRICS),
                tag.getFirst(FieldKey.YEAR),
                parseNumber(tag.getFirst(FieldKey.TRACK)),
                discNumber,
                audioFile.getAudioHeader().getTrackLength(),
                Files.size(path),
                Files.getLastModifiedTime(path).toMillis(),
                cover != null ? cover.hashId() : null,
                cover != null ? cover.path() : null
        );
    }

    /**
     * Parses a number string to int.
     * @param trackNumber A string such as "03".
     * @return an int of the number, or 0 if it fails.
     */
    private static int parseNumber(String trackNumber) {
        try {
            return Integer.parseInt(trackNumber);
        } catch (NumberFormatException e) {
            System.err.println("Failed to parse track number: " + trackNumber);
            return 0;
        }
    }

    /**
     * @param soundFilePath The audio file whose cover you're searching for.
     * @param covers A map of covers, to prevent hashing a cover if its already been hashed.
     * @return A Cover record.
     */
    private static Cover resolveCover(Path soundFilePath, Map<String, Cover> covers) {
        Path path = findCoverFile(soundFilePath.getParent());
        if (path == null) {
            return null;
        }
        return covers.computeIfAbsent(path.toString(), p -> new Cover(createHashId(path), p));
    }

    /**
     * Searches for cover.[extension] as defined in SUPPORTED_IMAGE_EXTENSIONS.
     * @param parent The folder the cover file is located.
     * @return A Path of the file, else null.
     */
    private static Path findCoverFile(Path parent){
        for (String extension : SUPPORTED_IMAGE_EXTENSIONS) {
            Path currentPath = parent.resolve("cover." + extension);
            if(Files.isRegularFile(currentPath) && Files.isReadable(currentPath)) {
                return currentPath;
            }
        }
        return null;
    }

    /**
     * Returns a 16-char length unique string.
     *
     * @param path - The file to be hashed
     * @return A string of the hash, such as g0u2CKRvhELqF1Vx
     */
    private static String createHashId(Path path) {
        try {
            BasicFileAttributes attrs = Files.readAttributes(path, BasicFileAttributes.class);
            String key = MUSIC_DIR.relativize(path).toString().replace('\\', '/')
                    + "|" + attrs.size()
                    + "|" + attrs.lastModifiedTime().toMillis();

            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(key.getBytes(StandardCharsets.UTF_8));

            return Base64.getUrlEncoder()
                    .withoutPadding()
                    .encodeToString(digest)
                    .substring(0, 16);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

}
