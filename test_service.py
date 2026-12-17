"""Baseline smoke tests, not an acceptance suite for the chosen feature."""
import unittest
from service import PageService
from model import generate_copy


class ServiceTests(unittest.TestCase):
    def test_manual_save_and_read_are_independent_snapshots(self):
        service = PageService()
        saved = service.save_page({"title": "New headline", "body": "New body"})
        self.assertEqual(saved["version"], 2)
        self.assertEqual(service.get_page()["title"], "New headline")
        saved["title"] = "External change"
        self.assertEqual(service.get_page()["title"], "New headline")

    def test_invalid_manual_save_preserves_saved_page(self):
        service = PageService()
        before = service.get_page()
        with self.assertRaises(ValueError):
            service.save_page({"title": "", "body": "Valid body"})
        self.assertEqual(service.get_page(), before)

    def test_generator_returns_copy_without_changing_its_input(self):
        page = {"title": "Original", "body": "Original body"}
        result = generate_copy(page, "Make it shorter")
        self.assertEqual(set(result), {"title", "body"})
        self.assertEqual(page["title"], "Original")


if __name__ == "__main__":
    unittest.main()
