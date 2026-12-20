# Rock Paper Scissors

A Rock Paper Scissors game built as my solution to [The Odin Project's Rock Paper Scissors project](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors).

## Tech stack

- HTML5
- CSS3
- TypeScript, compiled to ES modules with `tsc`

## Getting started

Install dependencies and compile the TypeScript sources:

```bash
npm install
npm run build   # compile src/ into dist/
```

For development, recompile on change:

```bash
npm run watch
```

## Project structure

```text
.
├── index.html            # Page entry point
├── emmets/
│   └── index.emmet       # Structural specification (Emmet SSOT)
├── styles/
│   ├── entry.css         # Stylesheet framework entry point
│   ├── tokens/           # Design tokens, split by value domain
│   │   ├── boxes.css
│   │   ├── typos.css
│   │   ├── colors.css
│   │   ├── fonts.css
│   │   ├── icons.css
│   │   └── layouts.css
│   ├── elements/         # Defaults for bare elements, split by role
│   │   ├── base.css
│   │   ├── content.css
│   │   └── interactive.css
│   ├── assets/           # Resource classes, split by resource
│   │   ├── fonts.css
│   │   └── icons.css
│   └── utilities/        # Single-purpose classes, split by operation
│       ├── colors.css
│       ├── typos.css
│       ├── boxes.css
│       └── layouts.css
├── assets/
│   ├── ui/
│   │   ├── fonts/        # Font files
│   │   └── icons/        # Icon files
│   └── media/
│       ├── images/       # Image files
│       └── videos/       # Video files
├── src/
│   ├── dom.ts            # DOM query helpers
│   ├── index.ts          # TypeScript entry point
│   ├── is.ts             # Type guard helper
│   └── random.ts         # Random selection helpers
├── dist/
├── tsconfig.json
└── package.json
```

## Status

Complete: the structural specification, runtime contract, markup, presentation,
and behavior are implemented.

## License

ISC
