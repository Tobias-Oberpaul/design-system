# website-parity
Compare actual shared elements across supplied website routes.

`website-parity.mjs` visits every supplied URL at desktop and mobile widths in both themes, includes loaded same-origin provider frames, compares computed type and surface signatures by semantic role and button variant, checks horizontal overflow and browser errors, and exercises code copying with a mocked clipboard. Optional WEBSITE_CAPTURE_DIR saves screenshots and a detailed discrepancy report. Run with npm run test:website -- followed by all consumer page URLs; specialized provider controls retain their own skin.

Animations remain enabled by default so missing motion foundations cannot be masked by reduced-motion handling. Set REDUCED_MOTION=reduce for a separate run.
