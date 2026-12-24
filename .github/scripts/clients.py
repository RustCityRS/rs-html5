"""Build HTML5 clients and publish a standalone project on each rs3/<revision> branch."""

import argparse
import json
import os
import re
import subprocess
import tarfile
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[2]
CLIENTS = ROOT / "clients"
OUT = ROOT / os.environ.get("OUT", "out")
MAX_SHARDS = 16
PUBLISHED = (
    "README.md", "LICENSE.md", "src", "tools", "client.html", "jav_config.ws", "tsconfig.json",
    "package.json", "bun.lock", "dist/client.html", "dist/client.js", "dist/jav_config.ws",
)


def branch(client: Path) -> str:
    name = client.relative_to(CLIENTS).as_posix()
    if not re.fullmatch(r"rs3/[0-9]+", name):
        raise ValueError(f"Invalid client path {name}")
    return name


def find_clients() -> list[Path]:
    clients = sorted(p.parent for p in CLIENTS.glob("rs3/*/client.json"))
    if not clients:
        raise ValueError("No HTML5 clients found")
    for client in clients:
        manifest = json.loads((client / "client.json").read_text(encoding="utf-8"))
        if branch(client) != f"rs3/{manifest['revision']}":
            raise ValueError(f"Revision mismatch in {client}")
    return clients


def shard_clients(clients: list[Path]) -> list[list[Path]]:
    """Balance batches by the size of the main script, largest first."""
    shards = [[] for _ in range(min(MAX_SHARDS, len(clients)))]
    weights = [0] * len(shards)
    sizes = {path: (path / "obf/bootstrap.js").stat().st_size for path in clients}
    for client in sorted(clients, key=lambda path: (-sizes[path], branch(path))):
        index = min(range(len(shards)), key=lambda i: (weights[i], len(shards[i])))
        shards[index].append(client)
        weights[index] += sizes[client]
    return shards


def decompile(client: Path, output_root: Path) -> Path:
    exe = "html5.exe" if os.name == "nt" else "html5"
    out = output_root / branch(client)
    # The generator installs the locked dependencies, type-checks and bundles.
    subprocess.run(
        [ROOT / "target/release" / exe, "decompile", client, "--rev", client.name, "-o", out],
        cwd=ROOT, check=True,
    )
    return out


def published_files(client: Path, out: Path) -> list[str]:
    package = json.loads((out / "package.json").read_text(encoding="utf-8"))
    if package["clientRevision"] != int(client.name):
        raise ValueError(f"Wrong client in {out}")
    files = list(PUBLISHED)
    config = (out / "jav_config.ws").read_text(encoding="utf-8")
    if match := re.search(r"^param=image=(splash[0-9]+\.gif)$", config, re.MULTILINE):
        files.extend([match[1], f"dist/{match[1]}"])
    for name in files:
        if not (out / name).exists():
            raise FileNotFoundError(out / name)
    return files


def archive_clients(clients: list[Path], archive_path: Path) -> None:
    """Keep only the publishable files from each clean build."""
    archive_path = archive_path.resolve()
    archive_path.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=archive_path.parent) as staging:
        packed = Path(staging) / "clients.tar.gz"
        with tarfile.open(packed, "w:gz", compresslevel=1) as archive:
            for client in clients:
                with TemporaryDirectory(dir=staging) as scratch:
                    out = decompile(client, Path(scratch))
                    # Check this build while its unminified scripts and Playwright are still available.
                    subprocess.run(
                        ["node", ROOT / "crates/html5-cli/tests/graphics.mjs", out],
                        cwd=ROOT, check=True,
                    )
                    for name in published_files(client, out):
                        archive.add(out / name, arcname=f"{branch(client)}/{name}")
        packed.replace(archive_path)


def git(*args, cwd=None, env=None):
    return subprocess.check_output(["git", *args], cwd=cwd or ROOT, env=env, text=True).strip()


def prepare_branch(client: Path) -> str:
    """Write a parentless commit without checking out a branch or touching the user's index."""
    dest = branch(client)
    out = OUT / dest
    files = published_files(client, out)
    manifest = json.loads((client / "client.json").read_text(encoding="utf-8"))
    git_dir = git("rev-parse", "--absolute-git-dir")
    head = git("rev-parse", "HEAD")
    version = os.environ.get("GITHUB_REF_NAME") or git("describe", "--tags", "--always")
    source = f"clients/{dest}"
    message = [
        f"RuneScape HTML5 {client.name}", "",
        f"Decompiled by rs-html5 {version} from {source}/ at {head}.", "",
    ]
    for filename, digest in sorted(manifest["scripts"].items()):
        message.append(f"{source}/obf/{filename}  SHA-256 {digest}")

    # The captures do not record a client build time. Use the generator commit
    # time to make repeated publication of the same tag reproducible.
    date = git("show", "-s", "--format=%cI", head)
    with TemporaryDirectory() as scratch:
        env = {**os.environ, "GIT_INDEX_FILE": str(Path(scratch) / "index")}
        for role in ("AUTHOR", "COMMITTER"):
            env[f"GIT_{role}_NAME"] = "github-actions[bot]"
            env[f"GIT_{role}_EMAIL"] = "41898282+github-actions[bot]@users.noreply.github.com"
            env[f"GIT_{role}_DATE"] = date
        git("--git-dir", git_dir, "--work-tree", ".", "-c", "core.autocrlf=false",
            "add", "--force", "--", *files, cwd=out, env=env)
        tree = git("write-tree", env=env)
        commit = git("commit-tree", tree, "-m", "\n".join(message), env=env)
    print(f"Prepared {dest} at {commit}", flush=True)
    return f"{commit}:refs/heads/{dest}"


def publish(clients: list[Path]) -> None:
    if clients:
        refs = [prepare_branch(client) for client in clients]
        git("push", "--atomic", "--force", os.environ.get("REMOTE", "origin"), *refs)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("matrix", help="Print the GitHub Actions build matrix.")
    build = commands.add_parser("decompile", help="Build, type-check and bundle clients.")
    release = commands.add_parser("publish", help="Replace the generated branches from OUT.")
    for command in (build, release):
        command.add_argument("--shard", type=int, help="Process only this zero-based batch.")
    build.add_argument("--archive", type=Path, help="Write a .tar.gz instead of building in OUT.")
    args = parser.parse_args(argv)
    clients = find_clients()
    if args.command == "matrix":
        print(json.dumps({"shard": list(range(len(shard_clients(clients))))}))
        return
    if args.shard is not None:
        shards = shard_clients(clients)
        if not 0 <= args.shard < len(shards):
            parser.error(f"Unknown shard {args.shard}")
        clients = shards[args.shard]
    if args.command == "publish":
        publish(clients)
    elif args.archive is not None:
        archive_clients(clients, args.archive)
    else:
        for client in clients:
            decompile(client, OUT)


if __name__ == "__main__":
    main()
