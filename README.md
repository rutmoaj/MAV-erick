# MAV-erick

# Endpoints

## Data Gatherer:

`GET /files/track/$id` - fetch a music track its ID. Audio is opus.

`GET /files/cover/$id` - fetch an album cover by its ID. Format is JPEG.

`GET /files/thumbnail/$id` - fetch an album cover thumbnail. If a thumbnail doesn't exist, one will be generated.

`GET /metadata` - Fetch cached metadata for every single track as a list

`POST /metadata/scan` - Scan for new tracks, then return a list

## Meta Data Provider:

`POST /sync` - Fetch metadata from Data Gatherer and persist to SQLite database.

`GET /albums` - Fetch all albums.

`GET /albums/$id` - Fetch an album by id.

`GET /albums/search` - Search for album by title.

`GET /artists` - Fetch all artists.

`GET /artists/$id` - Fetch an artist by id.

`GET /artists/search` - Search for artists by name.

`GET /tracks` - Fetch all tracks.

`GET /tracks/$id` - Fetch a track by id.

`GET /tracks/search` - Search for tracks by name.

`GET /tracks/$id/lyrics` - Fetch lyrics for a track by id.

## User Service:

`POST /user/register` - Register a new user

`GET /user/me` - Returns the user that's currently logged in

`PUT /user/change-password` - Change password of an existing user

`POST /user/favourite-songs` - Add favourite songs to user

`GET /user/favourite-songs` - See a set of strings of the user's favourite songs