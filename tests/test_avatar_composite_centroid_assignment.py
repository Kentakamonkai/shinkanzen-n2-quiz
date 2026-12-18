import importlib.util
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "audit-avatar-composite-centroid-assignment.py"
SPEC = importlib.util.spec_from_file_location("avatar_centroid_audit", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class CentroidAssignmentTests(unittest.TestCase):
    def test_touching_boxes_are_disambiguated_by_centres(self):
        seeds = [(0, 0, 10, 10), (10, 0, 20, 10)]
        component = (11, 2, 12, 3)
        self.assertEqual(MODULE.nearest_seed_index(component, seeds), 1)

    def test_leftmost_seed_wins_exact_tie(self):
        seeds = [(0, 0, 10, 10), (20, 0, 30, 10)]
        component = (10, 0, 20, 10)
        self.assertEqual(MODULE.nearest_seed_index(component, seeds), 0)

    def test_seed_is_nearest_to_itself(self):
        seeds = [(0, 0, 10, 10), (30, 0, 40, 10), (60, 0, 70, 10)]
        for index, seed in enumerate(seeds):
            self.assertEqual(MODULE.nearest_seed_index(seed, seeds), index)


if __name__ == "__main__":
    unittest.main()
