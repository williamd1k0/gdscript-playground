The site uses the checked-in browser bundle and notices in `web/src/lib`.
Normal site builds need no Node.js or npm. To refresh the vendor files,
run these commands from this directory and commit both generated files
along with any changes to the sources and lockfile.

```sh
npm ci --ignore-scripts
npm run build
```

The Dracula theme comes from UIW. When upgrading it, refresh
`uiw-LICENSE` from the matching tag in https://github.com/uiwjs/react-codemirror.
The plain-text console uses the Night colors defined in `index.js`.
