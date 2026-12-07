# site-motion
Reveal website content and changed views through the MDK content controller.

`site-motion.jsx` exports useMdkReveal for host-owned DOM refs. It selects disjoint content groups, uses createContentTransition with a total MDK timing budget, preserves host visibility and destroys the controller on cleanup. A key replays the reveal after a content change; initial:false skips the first reveal for nested interactive previews. Reduced motion skips animation. Reader entries use zero travel distance so animated content cannot displace anchor geometry. Consumers load the installed MDK motion.css, including all required tokens.
