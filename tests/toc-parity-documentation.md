# toc-parity
Compare the shared TOC and its navigation behavior across actual documentation pages.

`toc-parity.mjs` accepts running documentation URLs. It compares labeled, marker-only and compact rail styles in both themes, then verifies active-section tracking, anchor navigation, reload at a deep link and horizontal visibility of the current mobile item. TOC_CAPTURE_DIR optionally saves screenshots. Run explicitly after shared TOC changes; it adds no step to ordinary documentation maintenance.
