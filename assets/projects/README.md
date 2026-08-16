# Static assets

Add your real files here. Paths are referenced from the centralized
`src/data/portfolio.ts` file.

## Resume

Place your resume at:

```
public/assets/resume.pdf
```

The `personal.resume` value in `src/data/portfolio.ts` points to
`/assets/resume.pdf`. Replace it with your real resume file.

## Project screenshots

Place screenshots at:

```
public/assets/projects/sports-tracker.png
public/assets/projects/emonopoly.png
public/assets/projects/smartwardrobe.png
public/assets/projects/huda.png
public/assets/projects/expense-tracker.png
public/assets/projects/offchat.png
public/assets/projects/lucky-draw.png
public/assets/projects/web-calculator.png
public/assets/projects/c-language.png
```

Each project's `image` field in `src/data/portfolio.ts` controls which file is
used. Until a screenshot exists, the UI shows a clean placeholder area.
