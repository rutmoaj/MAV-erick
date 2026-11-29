# MAV-erick

# Endpoints

## Data Gatherer:

`GET /files/track/$id` - fetch a music track its ID. Audio is opus.

`GET /files/cover/$id` - fetch an album cover by its ID. Format is JPEG.

`GET /metadata` - Fetch cached metadata for every single track as a list

`POST /metadata/scan` - Scan for new tracks, then return a list