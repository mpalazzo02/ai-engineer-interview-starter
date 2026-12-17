"""Page state and generation workflow. State resets when the server restarts."""
from copy import deepcopy
from threading import Lock
from model import generate_copy


class PageService:
    def __init__(self, generator=generate_copy):
        self._page = {
            "id": "page-123", "version": 1,
            "title": "Meet our new headphones",
            "body": "Wireless headphones with up to 24 hours of battery life.",
        }
        self._lock = Lock()
        self.generator = generator

    def get_page(self):
        with self._lock:
            return deepcopy(self._page)

    def save_page(self, content):
        for field in ("title", "body"):
            if not isinstance(content.get(field), str) or not content[field].strip():
                raise ValueError(f"{field} must be nonblank text")
        with self._lock:
            self._page = {
                **self._page, "title": content["title"], "body": content["body"],
                "version": self._page["version"] + 1,
            }
            return deepcopy(self._page)

    def generate(self, instruction):
        page = self.get_page()
        generated = self.generator(page, instruction)
        return self.save_page(generated)
