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


def update_sort_metadata(project, repository):
    updated_at = repository.get("pushed_at") or repository.get("updated_at") or ""
    metadata = {
        "lang": repository.get("language") or "",
        "updated": updated_at[:10],
        "updatedAt": updated_at,
    }
    changed = any(project.get(key) != value for key, value in metadata.items())
    project.update(metadata)
    return changed


def main():
    with MANIFEST_PATH.open(encoding="utf-8") as manifest_file:
        manifest = json.load(manifest_file)

    if not isinstance(manifest, dict) or not isinstance(manifest.get("projects"), list):
        raise RuntimeError("Files/manifest.json must contain a projects array")

    projects = manifest["projects"]
    repositories = fetch_public_repositories()
    repositories_by_name = {repository["name"].casefold(): repository for repository in repositories}
    changed = False
    updated_projects = 0

    for project in projects:
        if not isinstance(project, dict) or not isinstance(project.get("name"), str):
            continue
        repository = repositories_by_name.pop(project["name"].casefold(), None)
        if repository and update_sort_metadata(project, repository):
            changed = True
            updated_projects += 1

    new_projects = [
        {
            "name": repository["name"],
            "runtime": "none",
            "lang": repository.get("language") or "",
            "updated": (repository.get("pushed_at") or repository.get("updated_at") or "")[:10],
            "updatedAt": repository.get("pushed_at") or repository.get("updated_at") or "",
        }
        for repository in repositories_by_name.values()
    ]

    if not new_projects and not changed:
        print("Manifest is up to date.")
        return

    projects.extend(sorted(new_projects, key=lambda project: project["name"].casefold()))
    with MANIFEST_PATH.open("w", encoding="utf-8", newline="\n") as manifest_file:
        json.dump(manifest, manifest_file, indent=2, ensure_ascii=False)
        manifest_file.write("\n")

    print(
        f"Updated sort metadata for {updated_projects} repositories and "
        f"added {len(new_projects)} public repositories."
    )


if __name__ == "__main__":
    main()
