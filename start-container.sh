#!/usr/bin/env bash

# Exit script if something goes wrong midway
set -e

# Make sure that datagatherer/music has music files or it wont do anything :(
mkdir -p datagatherer/music
mkdir -p datagatherer/data
mkdir -p datagatherer/thumbnails
mkdir -p userservice/data
mkdir -p metadataprovider/data

echo "Building Docker image..."
docker compose build

echo "Starting..."
docker compose up -d

echo "Setup complete!"
