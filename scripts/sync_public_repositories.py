import json
import os
import urllib.error
import urllib.request
from pathlib import Path


GITHUB_USERNAME = "Yrashka200"
MANIFEST_PATH = Path(__file__).resolve().parents[1] / "Files" / "manifest.json"
API_URL = f"https://api.github.com/users/{GITHUB_USERNAME}/repos"


def fetch_public_repositories():
    repositories = []
    page = 1

    while True:
        request = urllib.request.Request(
            f"{API_URL}?type=owner&per_page=100&page={page}",
            headers={
                "Accept": "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            },
        )
        token = os.environ.get("GITHUB_TOKEN")
        if token:
            request.add_header("Authorization", f"Bearer {token}")

        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                page_repositories = json.load(response)
        except (urllib.error.URLError, TimeoutError) as error:
            raise RuntimeError(f"GitHub API request failed on page {page}: {error}") from error

        if not isinstance(page_repositories, list):
            raise RuntimeError(f"GitHub API returned an invalid response on page {page}")

        repositories.extend(
            repository
            for repository in page_repositories
            if isinstance(repository, dict)
            and repository.get("name")
            and not repository.get("private", True)
        )

        if len(page_repositories) < 100:
            return repositories
        page += 1


def main():
    with MANIFEST_PATH.open(encoding="utf-8") as manifest_file:
        manifest = json.load(manifest_file)

    if not isinstance(manifest, dict) or not isinstance(manifest.get("projects"), list):
        raise RuntimeError("Files/manifest.json must contain a projects array")

    projects = manifest["projects"]
    existing_names = {
        project["name"].casefold()
        for project in projects
        if isinstance(project, dict) and isinstance(project.get("name"), str)
    }
    new_projects = [
        {"name": repository["name"], "runtime": "none"}
        for repository in fetch_public_repositories()
        if repository["name"].casefold() not in existing_names
    ]

    if not new_projects:
        print("Manifest is up to date; no repositories added.")
        return

    projects.extend(sorted(new_projects, key=lambda project: project["name"].casefold()))
    with MANIFEST_PATH.open("w", encoding="utf-8", newline="\n") as manifest_file:
        json.dump(manifest, manifest_file, indent=2, ensure_ascii=False)
        manifest_file.write("\n")

    print(f"Added {len(new_projects)} public repositories to Files/manifest.json.")


if __name__ == "__main__":
    main()
