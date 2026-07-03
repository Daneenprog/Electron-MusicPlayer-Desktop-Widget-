# Desk Cassette Player

A small frameless desktop widget styled as a cassette tape deck, built with Electron. It's the companion piece to my desk calendar widget, same idea of making a UI look like the physical object it's standing in for instead of just another rectangle with buttons in it.

## Why this design

Drop a folder of audio files onto it and it plays them back through a tape deck with spinning reels, a tape window that fills up as the track progresses, and a paper label showing the track title and artist, parsed straight from the filename the way an actual mixtape label would read ("Artist - Track"). The reels only spin while something is playing, which ended up being a nice, cheap way to show play state without needing a separate icon.

## What it does

- Loads one or more local audio files (click the label or the `+` button)
- Play, pause, skip forward and back through the loaded files
- Reels spin while playing, stop when paused
- Tape window fills left to right as the current track progresses
- Auto-advances to the next track when one finishes

## Running it

```bash
npm install
npm start
```

## Tech

Electron, HTML, CSS (radial gradients and keyframe animation for the reels, no images), vanilla JavaScript, the native HTML5 Audio API for playback
