"""Verification subprocess guard. Owner production processes do not import this."""
import os
from pathlib import Path
import sys

scratch = Path(os.environ["VIDEO_RESET_VERIFY_SCRATCH"]).resolve(strict=True)
stage = Path(os.environ["VIDEO_RESET_VERIFY_STAGE"]).absolute()
forbidden = {".env", "caller.token"}
net = {"socket.connect","socket.getaddrinfo","socket.sendto","socket.gethostbyname",
       "socket.gethostbyaddr","socket.getnameinfo"}
mutations = {"os.remove","os.rmdir","os.mkdir","os.chmod","os.chown","os.utime",
             "shutil.rmtree","winreg.SetValue","os.truncate"}

def check(path, write=False):
    if isinstance(path, int) or path is None:
        return
    if os.fsdecode(path).casefold() == os.devnull.casefold():
        return
    p = Path(os.path.abspath(os.fsdecode(path)))
    if p.is_relative_to(stage) or p.name.casefold() in forbidden and not p.is_relative_to(scratch):
        raise PermissionError(f"Verification access denied: {p}")
    if write and not p.is_relative_to(scratch):
        raise PermissionError(f"Verification write outside fixture area: {p}")

def audit(event, args):
    if event in net:
        raise PermissionError("PK_OFFLINE_NETWORK_DENIED")
    if event == "open":
        path, mode, flags = args
        writable = bool(flags & (os.O_WRONLY|os.O_RDWR|os.O_CREAT|os.O_TRUNC|os.O_APPEND))
        check(path, writable)
    elif event in mutations:
        if event.startswith("winreg"):
            raise PermissionError("Verification cannot write the registry")
        check(args[0], True)
    elif event in {"os.rename","os.link","os.symlink"}:
        check(args[0], True)
        check(args[1], True)
    elif event in {"shutil.copyfile","shutil.copymode","shutil.copystat"}:
        check(args[0])
        check(args[1], True)
    elif event in {"os.listdir","os.scandir"}:
        check(args[0])

sys.addaudithook(audit)
os.environ["VIDEO_RESET_GUARD_ACTIVE"] = "1"

