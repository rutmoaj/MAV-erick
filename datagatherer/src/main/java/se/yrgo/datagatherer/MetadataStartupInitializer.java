package se.yrgo.datagatherer;

import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import se.yrgo.datagatherer.metadata_extraction.MetadataExtractor;
import se.yrgo.datagatherer.metadata_extraction.ScanResult;
import se.yrgo.datagatherer.service.MetadataService;

@Component
public class MetadataStartupInitializer {

    private final MetadataService metadataService;

    public MetadataStartupInitializer(MetadataService metadataService) {
        this.metadataService = metadataService;
    }

    @EventListener(ApplicationReadyEvent.class)
    private void generateMetadata() {
        ScanResult result = MetadataExtractor.extractMetadataFromAllTracks(
                metadataService.getCachedMetadataAsMap()
        );
        result.printScanLog();
        metadataService.persist(result.tracks());
    }

}