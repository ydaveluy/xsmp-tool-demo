# XSMP Tool Demo

This repository demonstrates how to create an XSMP Modeler tool contribution.

The demo tool contributes:

- a descriptor, `demo.xsmptool`, that declares the `demo-tool` identifier
- a handler, `contributor.ts`, that registers the tool with XSMP Modeler
- a generator that writes Markdown catalogue summaries to `demo-gen/`
- a validator that reports project-local catalogue warnings
- a tiny example XSMP project that enables `tool 'demo-tool'`

## Build

```sh
npm install
npm run build
```

The build emits JavaScript and the `.xsmptool` descriptor into `lib/`.

## Try the tool in XSMP Modeler

Package the repository as a VS Code extension:

```sh
npm run package
```

Then install the generated `.vsix` in VS Code together with XSMP Modeler.
The XSMP Modeler extension discovers the `contributes.xsmp` entry in this
extension package and registers `demo-tool`.

Open the `example/` folder and use:

```text
tool 'demo-tool'
```

in `xsmp.project`. Generation writes Markdown summaries to `demo-gen/`.

## Files to inspect

- `package.json` shows the `contributes.xsmp` manifest entry.
- `src/demo.xsmptool` declares the tool identifier.
- `src/contributor.ts` connects the descriptor to generator and validator code.
- `src/generator.ts` implements `XsmpGenerator`.
- `src/validator.ts` registers extra XSMP catalogue checks.

