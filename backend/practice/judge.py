import os

import requests

JUDGE0_URL = os.getenv("JUDGE0_URL", "http://localhost:2358")
JUDGE0_AUTH_TOKEN = os.getenv("JUDGE0_AUTH_TOKEN", "")

# Judge0 language IDs. Python is 71 in Judge0 1.13.
LANGUAGE_IDS = {"python": 71}

STATUS_MAP = {
    3: "accepted",
    4: "wrong_answer",
    5: "time_limit",
    6: "compile_error",
}


def map_status(status_id):
    # Judge0 uses 7-12 for runtime errors and 13 for internal errors.
    return STATUS_MAP.get(status_id, "runtime_error")


def normalize(text):
    return "\n".join(line.rstrip() for line in (text or "").strip().splitlines())


def run_once(source_code, language, stdin):
    headers = {"X-Auth-Token": JUDGE0_AUTH_TOKEN} if JUDGE0_AUTH_TOKEN else {}
    payload = {
        "source_code": source_code,
        "language_id": LANGUAGE_IDS[language],
        "stdin": stdin or "",
    }
    res = requests.post(
        f"{JUDGE0_URL}/submissions?base64_encoded=false&wait=true",
        json=payload,
        headers=headers,
        timeout=20,
    )
    res.raise_for_status()
    return res.json()