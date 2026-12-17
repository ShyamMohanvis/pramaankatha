"""Execute the existing growth tests with local output and offline fixtures."""
import io
import socket
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError


def deny_network(event, args):
    if event in {"socket.connect", "socket.getaddrinfo", "socket.sendto",
                 "socket.gethostbyname", "socket.gethostbyaddr", "socket.getnameinfo"}:
        raise PermissionError("PK_OFFLINE_NETWORK_DENIED")


sys.addaudithook(deny_network)
with unittest.TestCase().assertRaisesRegex(PermissionError, "PK_OFFLINE_NETWORK_DENIED"):
    socket.getaddrinfo("fixture.invalid", 443)

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from growth.research import topic_researcher
from growth.openseo.client.openseo_client import OpenSEOClient

root = Path(__file__).resolve().parents[1]
def unauthenticated(request, *args, **kwargs):
    raise HTTPError(request.full_url, 401, "Unauthorized", {}, io.BytesIO())

with tempfile.TemporaryDirectory(prefix="pk-growth-") as temp:
    out = Path(temp)
    with patch.object(topic_researcher, "RESEARCH_DIR", out / "research"), \
            patch.object(topic_researcher, "TOPIC_BRIEFS_DIR", out / "briefs"), \
            patch("growth.openseo.client.openseo_client.ENV_FILE", out / "absent.env"), \
            patch("growth.openseo.client.openseo_client.DEFAULT_CACHE_DIR", out / "cache"), \
            patch("growth.openseo.client.openseo_client._external_request", side_effect=unauthenticated), \
            patch("urllib.request.urlopen", side_effect=AssertionError("unexpected network call")):
        suite = unittest.defaultTestLoader.discover(str(root / "growth/tests"))
        result = unittest.TextTestRunner(verbosity=2).run(suite)
raise SystemExit(not result.wasSuccessful())
