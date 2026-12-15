import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const output = "../../src/lib/codemirror";
const { metafile } = await build({
	entryPoints: ["index.js"],
	outfile: output + ".min.js",
	bundle: true,
	globalName: "CodeMirror",
	minify: true,
	metafile: true,
	banner: { js: "/*! See codemirror.LICENSE.txt for third-party notices. */" },
});

const packages = new Set();
for (const path of Object.keys(metafile.inputs)) {
	const match = path.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//);
	if (match) packages.add(match[1]);
}

const notices = [...packages].sort().map(dir => {
	const { name, version } = JSON.parse(readFileSync(dir + "/package.json"));
	// The two UIW packages omit their repository's MIT license file.
	const license = name.startsWith("@uiw/") ? "uiw-LICENSE" : dir + "/LICENSE";
	return name + " " + version + "\n\n" + readFileSync(license, "utf8").trim();
});
writeFileSync(output + ".LICENSE.txt", notices.join("\n\n") + "\n");
