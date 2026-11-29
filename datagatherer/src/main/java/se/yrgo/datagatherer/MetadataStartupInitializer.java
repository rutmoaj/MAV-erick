package se.yrgo.datagatherer;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import se.yrgo.datagatherer.entity.TrackMetadata;
import se.yrgo.datagatherer.metadata_extraction.MetadataExtractor;
import se.yrgo.datagatherer.service.MetadataService;

import java.util.Set;

@Component
public class MetadataStartupInitializer {

    private final MetadataService metadataService;

    public MetadataStartupInitializer(MetadataService metadataService) {
        this.metadataService = metadataService;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void generateMetadata() {
        Set<TrackMetadata> tracks = MetadataExtractor.scanAllTracks(
                        metadataService.getCachedMetadataAsMap()
                );

        metadataService.persist(tracks);
    }
}