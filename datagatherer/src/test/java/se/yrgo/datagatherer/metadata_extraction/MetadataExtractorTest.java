package se.yrgo.datagatherer.metadata_extraction;
import org.junit.jupiter.api.Test;
import se.yrgo.datagatherer.entity.TrackMetadata;
import se.yrgo.datagatherer.service.MetadataService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

public class MetadataExtractorTest {

    @Test
    public void testExtract() {
        MetadataExtractor.scanAllTracks();
    }

    @Test
    public void testExtractWithCache() {
        Set<TrackMetadata> tracks = MetadataExtractor.scanAllTracks();

        Map<String, TrackMetadata> cache = tracks.stream()
                .collect(Collectors.toMap(TrackMetadata::getPath, Function.identity()));

        MetadataExtractor.scanAllTracks(cache);
    }

}
