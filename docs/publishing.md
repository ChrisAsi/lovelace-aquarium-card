# Publishing checklist

Before publishing, review the current [Marketplace inclusion requirements](https://www.hacs.xyz/docs/publish/include/). The project is a dashboard plugin, not an integration.

1. Choose an OSI-approved license and add its full text to the repository. The catalog requires a license that GitHub recognizes.
2. Publish the repository on GitHub as `aquarium-cards`, or update the resource paths in the README if its name changes. Add a description and topics, and enable issues.
3. Push the committed `aquarium-card.js` bundle, README, screenshots, and workflow. Run the GitHub Actions workflow and resolve every HACS validation error without ignores. Do not assume local tests replace this check.
4. Publish a GitHub release after the workflow passes. Ensure the release tag contains the current root `aquarium-card.js` and `hacs.json`; include release notes and optionally attach the bundle as a release asset. Tags alone are not releases.
5. Test installation from the public GitHub URL as a custom dashboard repository in Home Assistant, including the resource, card picker, visual editor, and updates. Check that the README images render in the Marketplace and test manual installation as well.
6. Submit the repository in the `plugin` list of [hacs/default](https://github.com/hacs/default), following its current instructions. Catalog review may take time; custom-repository installation remains available in the meantime.

Once the GitHub URL is known, consider adding a [My Home Assistant repository link](https://my.home-assistant.io/create-link/?redirect=hacs_repository) to the README. Do not use the current private Git remote in public instructions.