import { launchBook } from "arrmatura-books";
import { launchVibeDevToolsClientApp } from "vibetron/client";
import pkg from "./package.json";
import glossary from "./www/glossary.json";
import project from "./project.json";

const { author, copyright, description, displayName, logo, keywords, name, version } = pkg;

const app = { id: name, name: displayName, logo, version, description, author, keywords, copyright };

const book = {
  indexUrl: "/index.json",
  docUrl: "/docs/*",
  scope: "docs",
};

launchBook({ app, book, glossary });

// Beside the book, not in it: the hot reload relaunches the book and keeps the vibe DevTools. Inert off localhost.
launchVibeDevToolsClientApp({ port: project.vibePort });
