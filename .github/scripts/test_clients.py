import hashlib
import json
import os
import subprocess
import tarfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

import clients


def project(revision):
    files = {
        name: f"{revision}/{name}\n".encode() for name in (
            "LICENSE.md", "README.md", "src/main.ts", "tools/bundle.ts",
            "client.html", "dist/client.html", "dist/client.js",
            "tsconfig.json", "tools/order.json", "bun.lock",
        )
    }
    files["package.json"] = json.dumps({"clientRevision": revision}).encode()
    files["jav_config.ws"] = files["dist/jav_config.ws"] = b"param=image=splash6.gif\n"
    files["splash6.gif"] = files["dist/splash6.gif"] = b"GIF89a\x00\xff"
    return files


class ClientWorkflowTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(TemporaryDirectory()))
        self.enterContext(patch.multiple(
            clients, ROOT=self.root, CLIENTS=self.root / "clients", OUT=self.root / "out"
        ))

    def client(self, revision):
        path = clients.CLIENTS / "rs3" / str(revision)
        (path / "obf").mkdir(parents=True)
        script = bytes(revision % 17 + 1)
        (path / "obf/bootstrap.js").write_bytes(script)
        (path / "client.json").write_text(json.dumps({
            "revision": revision, "minor": 1, "source": "https://example.org/bootstrap.js",
            "scripts": {"bootstrap.js": hashlib.sha256(script).hexdigest()},
        }))
        return path

    @staticmethod
    def decompile(client, output_root):
        out = output_root / client.relative_to(clients.CLIENTS)
        files = project(int(client.name))
        for name in ("node_modules/ignore.ts", ".html5-output.json", "dist/scripts/client.js",
                     "tests/test-cursor.cjs", "LICENSE.txt", "cache.txt", "scratch.log"):
            files[name] = b"excluded"
        for name, data in files.items():
            path = out / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
        return out

    def test_shards_cover_more_than_256_clients_exactly_once(self):
        paths = [self.client(rev) for rev in range(600, 870)]
        self.assertEqual(clients.find_clients(), paths)
        shards = clients.shard_clients(paths)
        self.assertEqual(shards, clients.shard_clients(paths[::-1]))
        self.assertEqual(len(shards), clients.MAX_SHARDS)
        self.assertTrue(all(shards))
        self.assertCountEqual([client for shard in shards for client in shard], paths)
        with redirect_stdout(StringIO()) as output:
            clients.main(["matrix"])
        self.assertEqual(json.loads(output.getvalue()), {"shard": list(range(len(shards)))})

    def test_archive_contains_only_the_standalone_projects(self):
        paths = [self.client(780), self.client(858)]
        archive = self.root / "clients.tar.gz"
        with patch.object(clients, "decompile", self.decompile), patch.object(subprocess, "run") as check:
            clients.archive_clients(paths, archive)
        self.assertEqual([call.args[0][-1].name for call in check.call_args_list], ["780", "858"])
        expected = {
            f"rs3/{path.name}/{name}": data
            for path in paths for name, data in project(int(path.name)).items()
        }
        with tarfile.open(archive) as packed:
            files = [entry for entry in packed if entry.isfile()]
            self.assertCountEqual([entry.name for entry in files], expected)
            for entry in files:
                self.assertEqual(packed.extractfile(entry).read(), expected[entry.name])

    def test_shader_failure_prevents_replacing_the_archive(self):
        archive = self.root / "clients.tar.gz"
        archive.write_bytes(b"previous")
        failure = subprocess.CalledProcessError(1, "node")
        with patch.object(clients, "decompile", self.decompile), patch.object(subprocess, "run", side_effect=failure):
            with self.assertRaises(subprocess.CalledProcessError):
                clients.archive_clients([self.client(780)], archive)
        self.assertEqual(archive.read_bytes(), b"previous")

    def test_publish_replaces_independent_snapshots_and_preserves_the_index(self):
        remote = self.root / "remote.git"
        self.enterContext(patch.dict(os.environ, {
            "REMOTE": str(remote), "GIT_ALLOW_PROTOCOL": "file", "GIT_CONFIG_GLOBAL": os.devnull,
        }))

        def git(*args, cwd=self.root):
            return subprocess.check_output(["git", *args], cwd=cwd, text=True).strip()

        git("init", "-q", "-b", "master")
        git("init", "-q", "--bare", str(remote))
        paths = [self.client(780), self.client(858)]
        git("add", "clients")
        git("-c", "user.name=Test", "-c", "user.email=test@example.org", "commit", "-qm", "Generator")
        (self.root / "edit").write_bytes(b"staged")
        git("add", "edit")
        index = git("write-tree")
        for path in paths:
            self.decompile(path, clients.OUT)
        clients.publish(paths)
        (clients.OUT / "rs3/858/src/main.ts").write_bytes(b"updated")
        clients.publish(paths)
        self.assertEqual(git("write-tree"), index)
        self.assertEqual(git("branch", "--show-current"), "master")
        self.assertEqual(git("branch", "--format=%(refname:short)", cwd=remote).splitlines(), ["rs3/780", "rs3/858"])
        for rev in (780, 858):
            ref = f"rs3/{rev}"
            self.assertEqual(git("rev-list", "--count", ref, cwd=remote), "1")
            self.assertCountEqual(git("ls-tree", "-r", "--name-only", ref, cwd=remote).splitlines(), project(rev))
        self.assertEqual(git("show", "rs3/858:src/main.ts", cwd=remote), "updated")


if __name__ == "__main__":
    unittest.main()
