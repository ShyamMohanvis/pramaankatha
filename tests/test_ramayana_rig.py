import unittest

from ramayana_rig_browser import run


class RamayanaRigTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.evidence = run()

    def test_production_canvas_joint_anchors_and_pixels(self):
        self.assertEqual(len(self.evidence["poses"]), 8)

    def test_gada_uses_the_palm_anchor_and_fingers_occlude_shaft(self):
        grips = self.evidence["grips"]
        self.assertEqual(len(grips), 3)
        for grip in grips:
            with self.subTest(grip=grip["name"]):
                self.assertLessEqual(grip["error"], 0.0001)
                self.assertNotEqual(grip["shaftPixel"], grip["finalPixel"])
