#!/usr/bin/env python3
"""
IELTS Mastery Studio (v90.18) — Batch Multi-Voice Listening Audio Renderer
Reads tools/listening-scripts-47-v90.json (47 tracks, 546 turns) and renders
authentic multi-speaker UK / AU / US MP3 files named {track_id}.mp3 using Edge-TTS,
plus writes a ready-to-import audio-manifest.json in the output folder.

Usage:
  1) Preview voice assignments without rendering (no dependencies needed):
       python3 tools/generate-listening-audio.py --dry-run

  2) Render 2 sample tracks first:
       pip install edge-tts
       python3 tools/generate-listening-audio.py --tracks l-full-s1,l0-sec1f --out ./audio

  3) Render all 47 tracks:
       python3 tools/generate-listening-audio.py --out ./audio
"""
import argparse
import asyncio
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

VOICE_MAP = {
    "female_uk": ["en-GB-SoniaNeural", "en-GB-LibbyNeural", "en-GB-MaisieNeural"],
    "male_uk":   ["en-GB-RyanNeural", "en-GB-ThomasNeural"],
    "female_au": ["en-AU-NatashaNeural", "en-AU-AnnetteNeural"],
    "male_au":   ["en-AU-WilliamNeural", "en-AU-DarrenNeural"],
    "female_us": ["en-US-JennyNeural", "en-US-AriaNeural", "en-US-MichelleNeural"],
    "male_us":   ["en-US-GuyNeural", "en-US-ChristopherNeural"],
}


def assign_voices_for_track(track):
    """Assign distinct neural voices to each unique speaker in a track."""
    speaker_voice = {}
    role_counter = {}
    for turn in track.get("turns", []):
        sp = turn.get("speaker", "Speaker")
        if sp in speaker_voice:
            continue
        role = turn.get("voiceRole", "female_uk")
        pool = VOICE_MAP.get(role, VOICE_MAP["female_uk"])
        idx = role_counter.get(role, 0)
        speaker_voice[sp] = pool[idx % len(pool)]
        role_counter[role] = idx + 1
    return speaker_voice


async def render_track_edge_tts(track, out_mp3: Path, rate: str, pause_ms: int):
    import edge_tts

    speaker_voice = assign_voices_for_track(track)
    turns = track.get("turns", [])
    if not turns:
        return False

    ffmpeg = shutil.which("ffmpeg")
    with tempfile.TemporaryDirectory(prefix="ielts_tts_") as tmp:
        tmp_dir = Path(tmp)
        part_files = []
        for i, turn in enumerate(turns):
            text = (turn.get("text") or "").strip()
            if not text:
                continue
            voice = speaker_voice.get(turn.get("speaker", "Speaker"), "en-GB-SoniaNeural")
            part_path = tmp_dir / f"turn_{i:03d}.mp3"
            comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            await comm.save(str(part_path))
            part_files.append(part_path)

        if not part_files:
            return False

        out_mp3.parent.mkdir(parents=True, exist_ok=True)
        if ffmpeg and len(part_files) > 1:
            # Generate short silence gap between turns for natural IELTS pacing
            gap_path = tmp_dir / "gap.mp3"
            subprocess.run(
                [
                    ffmpeg, "-y", "-loglevel", "error",
                    "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
                    "-t", f"{pause_ms / 1000.0:.3f}",
                    "-q:a", "9", "-acodec", "libmp3lame", str(gap_path),
                ],
                check=True,
            )
            concat_list = tmp_dir / "concat.txt"
            lines = []
            def _ff_quote(p_str: str) -> str:
                return p_str.replace("'", "'\\''")
            for idx, pf in enumerate(part_files):
                lines.append(f"file '{_ff_quote(pf.as_posix())}'")
                if idx < len(part_files) - 1:
                    lines.append(f"file '{_ff_quote(gap_path.as_posix())}'")
            concat_list.write_text("\n".join(lines), encoding="utf-8")
            subprocess.run(
                [
                    ffmpeg, "-y", "-loglevel", "error",
                    "-f", "concat", "-safe", "0", "-i", str(concat_list),
                    "-c:a", "libmp3lame", "-b:a", "96k", str(out_mp3),
                ],
                check=True,
            )
        else:
            # Fallback direct MP3 concatenation if ffmpeg is not installed
            with out_mp3.open("wb") as out_f:
                for pf in part_files:
                    out_f.write(pf.read_bytes())
    return True


def write_manifest(out_dir: Path, tracks, base_url: str):
    manifest = {
        "schema": "ielts-audio-manifest-v90",
        "version": "v90.18",
        "baseUrl": base_url.rstrip("/"),
        "ext": ".mp3",
        "totalTracks": 0,
        "entries": {},
    }
    for t in tracks:
        tid = t["id"]
        mp3_path = out_dir / f"{tid}.mp3"
        if mp3_path.exists():
            manifest["entries"][tid] = {
                "title": t["title"],
                "part": t["part"],
                "accent": t["accent"],
                "url": f"{base_url.rstrip('/')}/{tid}.mp3",
            }
    manifest["totalTracks"] = len(manifest["entries"])
    manifest_path = out_dir / "audio-manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return manifest_path


def main():
    parser = argparse.ArgumentParser(description="Render 47 IELTS Listening MP3 tracks from scripts JSON.")
    parser.add_argument("--scripts", default="tools/listening-scripts-47-v90.json", help="Path to 47-track scripts JSON")
    parser.add_argument("--out", default="./audio", help="Output folder for MP3 files")
    parser.add_argument("--base-url", default="./audio", help="Base URL written into generated audio-manifest.json")
    parser.add_argument("--tracks", default="", help="Comma-separated track IDs to render (empty = all 47)")
    parser.add_argument("--rate", default="+0%", help="Edge-TTS speaking rate (e.g. -5%%, +0%%, +5%%)")
    parser.add_argument("--pause-ms", type=int, default=450, help="Pause between dialogue turns in ms (requires ffmpeg)")
    parser.add_argument("--overwrite", action="store_true", help="Re-render existing MP3 files")
    parser.add_argument("--dry-run", action="store_true", help="Preview voice assignments without calling TTS")
    args = parser.parse_args()

    scripts_path = Path(args.scripts)
    if not scripts_path.exists():
        print(f"ERROR: Scripts file not found: {scripts_path}", file=sys.stderr)
        sys.exit(1)

    bundle = json.loads(scripts_path.read_text(encoding="utf-8"))
    tracks = bundle.get("tracks", [])
    if args.tracks.strip():
        wanted = {x.strip().lower() for x in args.tracks.split(",") if x.strip()}
        tracks = [t for t in tracks if t["id"].lower() in wanted]

    print(f"Loaded {len(tracks)} track(s) from {scripts_path} (schema={bundle.get('schema')}).")

    if args.dry_run:
        for t in tracks:
            voices = assign_voices_for_track(t)
            voice_str = ", ".join(f"{k} -> {v}" for k, v in voices.items())
            print(f"  [{t['id']}] ({t['accent']}, {len(t['turns'])} turns, ~{t['estDurationSec']}s) {voice_str}")
        print(f"DRY-RUN OK: {len(tracks)} tracks ready.")
        return

    try:
        import edge_tts  # noqa: F401
    except ImportError:
        print("ERROR: edge-tts is not installed. Run: pip install edge-tts", file=sys.stderr)
        sys.exit(1)

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    rendered = 0
    for idx, t in enumerate(tracks, 1):
        out_mp3 = out_dir / f"{t['id']}.mp3"
        if out_mp3.exists() and not args.overwrite:
            print(f"[{idx}/{len(tracks)}] Skip existing {out_mp3.name}")
            continue
        print(f"[{idx}/{len(tracks)}] Rendering {out_mp3.name} ({len(t['turns'])} turns, {t['accent']})...")
        asyncio.run(render_track_edge_tts(t, out_mp3, args.rate, args.pause_ms))
        rendered += 1

    mpath = write_manifest(out_dir, bundle.get("tracks", []), args.base_url)
    print(f"DONE: Rendered {rendered} file(s). Manifest saved to {mpath}")


if __name__ == "__main__":
    main()
