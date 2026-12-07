# code-block
Provide one accessible code panel and copy interaction for React and authored HTML.

`code-block.jsx` exports CodeBlock for React/MDX, CopyButton and useCodeBlocks for trusted authored HTML. The hook memoizes the raw HTML and creates stable toolbar portal hosts after hydration; cleanup unwraps the original pre elements. CopyButton copies only code, reserves its confirmation width, announces success and exposes a manual-copy hint on clipboard failure. No clipboard access occurs until a click. Styles are owned by website-content.css.
