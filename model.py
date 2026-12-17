"""Deterministic stand-in for an AI provider. No credentials or network needed."""
import time


def generate_copy(page, instruction):
    if not isinstance(instruction, str) or not instruction.strip():
        raise ValueError("Enter a revision instruction")
    time.sleep(1)  # Makes the generation experience visible in the browser.
    if "battery" in instruction.lower():
        return {"title": "Listen for longer", "body": "Enjoy up to 24 hours of battery life."}
    if "short" in instruction.lower():
        return {"title": "Your sound. Your space.", "body": "Wireless headphones for everyday listening."}
    return {"title": "Make room for better sound", "body": "Meet your everyday wireless headphones."}
