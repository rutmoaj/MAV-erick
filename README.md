# MAV-erick

## The ULTIMATE music player app

---

## Description

MAVerick allows you to browse a large music collection, using the music file metadata as source for its structure.

You will be able to find songs based on title, album, artist, genre and years.

To add songs, simply put any ogg, flac or opus file in the `./datagatherer/music` folder.

File structure is up to you, but `ARTIST/ALBUM/TRACK.ogg` is the recommended structure.

If you also want to show a cover image for an album, add a file called `cover.jpg` or `cover.png` in the album directory.

You can scan for new songs added during runtime from the front-end website, so a restart is not required.

The metadata tags scanned for are as follows:

`title` `artist` `genre` `album` `year` `lyrics` `trackNumber` `discNumber`

---

## Requirements

- Docker
- Docker Compose

## Usage


Start all containers with:

Linux: `start-container.sh`

Windows `start-container.bat`

The front-end is hosted on port `http://localhost:9003`

Use a browser to access it.

**NOTE**: If you don't have any music in `./datagatherer/music` this app will still work, but you won't get anything to search for.

---
# Endpoints

## Data Gatherer:

`GET /files/track/$id` - Download a song by its ID.

`GET /files/cover/$id` - Download album cover by its ID.

`GET /files/thumbnail/$id` - Download an album cover thumbnail. If a thumbnail doesn't exist, one will be generated.

`GET /metadata` - Fetch cached metadata for every single track as a list

`POST /metadata/scan` - Scan for new tracks, then return a list of every track. Only needs to be used if new tracks are added during runtime.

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

`POST /user/register` - Register a new user with name, username, and password. Starts session and returns sessionId.

`POST /user/login` - Login with username and password. Starts session and returns sessionId

`POST /user/logout` - Invalidates the users login session. Requires sessionId in header.

`GET /user/me` - Returns the user that's currently logged in. Requires sessionId in header

`PUT /user/favourite-songs/{trackId}` - Add favourite song to user. Requires sessionId in header

`DELETE /user/favourite-songs/{trackId}` - Remove favourite song from user. Requires sessionId in header

`GET /user/favourite-songs` - See a set of strings of the user's favourite songs. Requires sessionId in header
