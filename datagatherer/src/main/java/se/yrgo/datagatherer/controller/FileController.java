package se.yrgo.datagatherer.controller;

import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import se.yrgo.datagatherer.service.FileService;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@RestController
@RequestMapping("/files")
public class FileController {
    private final FileService fileService;

    public FileController(FileService fs) {
        this.fileService = fs;
    }

    @GetMapping("/track/{hashId}")
    public ResponseEntity<Resource> getTrackFile(@PathVariable String hashId) throws IOException {
        Path trackPath = fileService.getTrackPathById(hashId);
        return serveFile(trackPath, MediaType.parseMediaType(Files.probeContentType(trackPath)));
    }

    @GetMapping("/cover/{hashId}")
    public ResponseEntity<Resource> getCoverFile(@PathVariable String hashId) throws IOException {
        Path coverPath = fileService.getCoverPathById(hashId);
        return serveFile(coverPath, MediaType.parseMediaType(Files.probeContentType(coverPath)));
    }

    @GetMapping("/thumbnail/{hashId}")
    public ResponseEntity<Resource> getCoverThumbnailFile(@PathVariable String hashId) throws IOException{
        Path thumbnailPath = fileService.getOrGenerateThumbnail(hashId);
        return serveFile(thumbnailPath, MediaType.IMAGE_JPEG);
    }

    private ResponseEntity<Resource> serveFile(Path path, MediaType contentType) throws IOException {
        Resource resource = new FileSystemResource(path);
        return ResponseEntity.ok()
                .contentType(contentType)
                .contentLength(resource.contentLength())
                .body(resource);
    }
}
