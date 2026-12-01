#!/bin/sh
# Extrai os frames dos clipes de apoio (media/*.mp4, 24 fps) para .cache/ (não vai pro git).
cd "$(dirname "$0")" && mkdir -p .cache
for f in media/*.mp4; do id=$(basename "$f" .mp4); [ -f ".cache/${id}_0001.jpg" ] || ffmpeg -loglevel error -y -i "$f" -q:v 3 ".cache/${id}_%04d.jpg"; done
