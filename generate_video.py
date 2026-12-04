import subprocess
import urllib.request
import os
import tempfile

CLIPS = [
    ("stove", "https://cdn.coverr.co/videos/coverr-stove-1451/1080p.mp4", 0.5, 2.8),
    ("cooking", "https://cdn.coverr.co/videos/coverr-chef-cooking-in-a-restaurant-3327/1080p.mp4", 1.0, 2.8),
    ("pots", "https://cdn.coverr.co/videos/coverr-cooking-food-in-metallic-pots-3585/1080p.mp4", 0.5, 2.8),
    ("plating", "https://cdn.coverr.co/videos/coverr-chef-preparing-a-dish-at-a-restaurant-6248/1080p.mp4", 1.0, 2.8),
    ("parsley", "https://cdn.coverr.co/videos/coverr-chef-adding-parsley-to-a-dish-in-a-restaurant-2340/1080p.mp4", 0.5, 2.8),
    ("serving", "https://cdn.coverr.co/videos/coverr-serving-appetizers-5268/720p.mp4", 0.5, 2.8),
    ("friends", "https://cdn.coverr.co/videos/coverr-friends-talking-at-a-restaurant-8705/1080p.mp4", 0.5, 2.8),
]

os.makedirs("public/videos", exist_ok=True)
os.makedirs("public/images", exist_ok=True)

with tempfile.TemporaryDirectory() as tmpdir:
    processed = []
    for i, (name, url, start, dur) in enumerate(CLIPS):
        raw_path = os.path.join(tmpdir, f"{i}_{name}_raw.mp4")
        proc_path = os.path.join(tmpdir, f"{i}_{name}.mp4")
        print(f"Downloading {name}...")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as resp, open(raw_path, "wb") as f:
            f.write(resp.read())

        # Trim, speed up 1.18x for energetic tempo, scale/crop to 1920x1080 30fps, warm rich color grade
        vf = (
            "setpts=0.85*PTS,"
            "scale=1920:1080:force_original_aspect_ratio=increase,"
            "crop=1920:1080,"
            "fps=30,"
            "eq=contrast=1.08:saturation=1.22:brightness=-0.02,"
            "format=yuv420p"
        )
        subprocess.run([
            "ffmpeg", "-y", "-ss", str(start), "-t", str(dur), "-i", raw_path,
            "-an", "-vf", vf,
            "-c:v", "libx264", "-preset", "fast", "-crf", "21",
            proc_path
        ], check=True)
        processed.append(proc_path)

    # Probe exact durations so xfade offsets never drift
    durations = []
    for p in processed:
        out = subprocess.check_output([
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", p
        ]).decode().strip()
        durations.append(float(out))

    transitions = ["fade", "smoothleft", "fadefast", "wiperight", "smoothright", "fade"]
    xfade_dur = 0.35

    input_args = []
    for p in processed:
        input_args.extend(["-i", p])

    filter_parts = [f"[{i}:v]setpts=PTS-STARTPTS[v{i}]" for i in range(len(processed))]
    current = "[v0]"
    running_len = durations[0]
    for i in range(1, len(processed)):
        offset = max(0.1, running_len - xfade_dur)
        tr = transitions[(i - 1) % len(transitions)]
        out_tag = "[outv]" if i == len(processed) - 1 else f"[f{i}]"
        filter_parts.append(
            f"{current}[v{i}]xfade=transition={tr}:duration={xfade_dur}:offset={offset:.3f}{out_tag}"
        )
        current = out_tag
        running_len = offset + durations[i]

    desktop_out = "public/videos/hero-food.mp4"
    subprocess.run([
        "ffmpeg", "-y", *input_args,
        "-filter_complex", ";".join(filter_parts),
        "-map", "[outv]",
        "-c:v", "libx264", "-preset", "medium", "-crf", "23",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        desktop_out
    ], check=True)

    # Mobile vertical crisp cut (720x1280)
    mobile_out = "public/videos/hero-food-mobile.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-i", desktop_out,
        "-vf", "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280",
        "-c:v", "libx264", "-preset", "fast", "-crf", "26",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        mobile_out
    ], check=True)

    # Update poster image from frame 1 of energetic reel
    subprocess.run([
        "ffmpeg", "-y", "-ss", "0.5", "-i", desktop_out,
        "-vframes", "1", "-q:v", "2", "public/images/hero-poster.jpg"
    ], check=True)

print("Energetic live-action hero reel generated successfully!")
