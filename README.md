# M324 12e - Generate HTML from Markdown

Group: Mattia, Enes, Jon

---

[TOC]

---

## What it does (this is the live demo!)

A GitHub Actions workflow converts this `README.md` into `README.html`
and commits the generated file back to the repository.

## Trigger

The workflow runs on every push to `main` that changes `README.md`.
It can also be started manually (`workflow_dispatch`).

## Steps

1. Check out the repository
2. Install Node.js and the dependencies (`npm ci`)
3. Run `node convert.js` (our exam solution with `markdown-it`)
4. Commit `README.html` if it changed

## Demo

Edit this file, push it, and look at the new commit
`Update README.html` by `github-actions[bot]`.

Test: this line was added to trigger the workflow.
