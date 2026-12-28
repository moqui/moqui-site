# Rebuild the parts index

The website serves a static [inventory.json](inventory.json). Regenerate it when the source snapshot or homepage credits change. It requires Python 3.11 or newer, Cargo, and a clean local checkout of mr-moqui with helpers/mr-gpl-helper, the mr-three add-on and the Rust dependencies already in the Cargo cache.

From the website root run

    python3 open-source/inventory.py ../mr-moqui

Review the changed versions, mappings and counts. Serve the site over HTTP to try the index. No build tools or GitHub API calls are needed by visitors.

## Scope

- The JSON records the Git revision of each checkout and links to the source files at those revisions. The featured projects, logos and explanations come from this site's homepage. Project names are mapped to packages by the aliases in inventory.py.
- Cargo runs offline with all features and locked versions. The generator checks all four Cargo resolutions against their lockfiles and includes packages with an external source. A local crate requesting a package makes it direct within that source. A shared dependency may have a different role in another resolution.
- The desktop app has no committed lockfile. Its non-path dependencies are shown as version requirements. Workspaces can include platform-specific, optional, test and build packages.
- The npm lockfiles cover the browser and whiteboard builds and mr-three’s browser and model builds. Top-level packages requested by the respective root manifest are direct. Identical package versions are combined, with the originating sources retained.
- The browser file manifest has separate records for the distributed bundles and their combined terms. Its license-texts entry is supporting material. For a missing license field, check the package source and the third-party notices.
- The model packs behind the town in mr-three come from its build/kits/sources.json.
- The program list is a reviewed selection. Check the configuration, build scripts and deployment guide when refreshing it. The OpenSearch version is the download default. The Chromium revision varies by build.

The index is for exploring the source tree. To produce a release inventory, identify the package, target and enabled features, then check the files and notices in the actual archive.
