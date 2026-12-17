"""Isolated visual and timing regression fixtures."""
from fractions import Fraction
from pathlib import Path
import subprocess
import tempfile
import unittest

from PIL import Image, ImageDraw

from tools.production_qa import motion, offset_ms, sample_frames
from audio.sound_design.sound_mixer import mux_video_with_master_audio


class ProductionFixtures(unittest.TestCase):
    def test_layer_order_keeps_attachment_visible(self):
        def scene(background_last):
            image = Image.new("RGB", (20, 20))
            draw = ImageDraw.Draw(image)
            if not background_last:
                draw.rectangle((0, 10, 19, 19), "brown")
            draw.rectangle((6, 4, 11, 15), "gold")
            if background_last:
                draw.rectangle((0, 10, 19, 19), "brown")
            return image

        self.assertNotEqual(scene(True).getpixel((7, 13)), (255, 215, 0))
        self.assertEqual(scene(False).getpixel((7, 13)), (255, 215, 0))
        self.assertEqual(scene(True).getpixel((17, 13)), scene(False).getpixel((17, 13)))

    def test_freeze_and_motion(self):
        still = Image.new("RGB", (10, 10))
        moved = still.copy()
        moved.putpixel((4, 5), (255, 255, 255))
        self.assertEqual(motion(still, still.copy()), 0)
        self.assertGreater(motion(still, moved), 0)
        self.assertEqual(sample_frames(10, 31), [10, 15, 20, 25, 30])
        self.assertEqual(sample_frames(5, 6), [5])

    def test_audio_cue_offset_at_two_delivery_rates(self):
        self.assertEqual(offset_ms(30, Fraction(30), 1.125), 125)
        self.assertEqual(offset_ms(30, Fraction(30), 1), 0)
        self.assertEqual(offset_ms(60, Fraction(60), 1), 0)

    def test_mux_keeps_full_video_when_audio_ends_early(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            video, audio, out = (root / name for name in ("video.mp4", "short.wav", "out.mp4"))
            subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i",
                            "color=s=64x64:r=30:d=1", "-c:v", "libx264", str(video)],
                           check=True, timeout=10)
            for duration in ("0.3", "1.4"):
                with self.subTest(duration=duration):
                    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
                                    f"sine=frequency=330:duration={duration}", str(audio)],
                                   check=True, timeout=10)
                    mux_video_with_master_audio(video, audio, out)
                    probe = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0",
                                                     "-show_entries", "stream=nb_frames", "-of", "csv=p=0",
                                                     str(out)], timeout=10)
                    self.assertEqual(int(probe.strip()), 30)
                    original = out.read_bytes()
                    with self.assertRaises(FileExistsError):
                        mux_video_with_master_audio(video, audio, out)
                    self.assertEqual(out.read_bytes(), original)
                    out.unlink()
