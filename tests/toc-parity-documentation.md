# toc-parity
Compare the shared TOC and its navigation behavior across actual documentation pages.

`toc-parity.mjs` accepts running documentation URLs. It compares labeled, marker-only and compact rail styles in both themes, then verifies active-section tracking, anchor navigation, reload at a deep link and horizontal visibility of the current mobile item. TOC_CAPTURE_DIR optionally saves screenshots. Run explicitly after shared TOC changes; it adds no step to ordinary documentation maintenance.

The default run enables animations, verifies required MDK CSS tokens and checks that wide-screen marker transitions call the Web Animations API. Set REDUCED_MOTION=reduce for a separate accessibility run. Reduced motion alone cannot validate transition setup.

Native anchor checks wait for the scrolling surface to settle before starting the next navigation; an active heading alone does not mean smooth scrolling has finished.
