# Lighthouse Audit

Stage: 5.3 performance and accessibility audit.

Target:

- Local production server: `http://localhost:3030`
- Command:

```powershell
New-Item -ItemType Directory -Force -Path .tmp2 | Out-Null
$env:TEMP = (Resolve-Path .tmp2).Path
$env:TMP = (Resolve-Path .tmp2).Path
npx lighthouse http://localhost:3030 --output=json --output-path=.lighthouse-stage5.json --chrome-flags="--headless --no-sandbox --disable-dev-shm-usage" --only-categories=performance,accessibility,best-practices --quiet
```

Result:

| Category       | Score |
| -------------- | ----- |
| Performance    | 93    |
| Accessibility  | 97    |
| Best Practices | 96    |

Key timings:

| Metric                         | Value   |
| ------------------------------ | ------- |
| First Contentful Paint         | 1.2 s   |
| Largest Contentful Paint       | 3.2 s   |
| Largest Contentful Paint exact | 3169 ms |
| Total Blocking Time            | 50 ms   |
| Time to Interactive            | 3.4 s   |
| Cumulative Layout Shift        | 0       |
| Total byte weight              | 360 KiB |

Initial JavaScript check:

| Bundle set                       | Raw        | gzip      | brotli    |
| -------------------------------- | ---------- | --------- | --------- |
| Modern browser script tags       | 1031.8 KiB | 291.8 KiB | 246.9 KiB |
| All script tags including legacy | 1141.8 KiB | 334.1 KiB | 284.9 KiB |

Interpretation:

- The Lighthouse category thresholds are met.
- The LCP sub-budget is not met in this Windows Chrome run: 3169 ms versus the 2500 ms target.
- The generated course catalog is no longer part of initial JavaScript; chapter bundles and boss questions now load as on-demand JSON.
- The remaining initial JavaScript overage is mostly framework, KaTeX, and app-shell code. Further reduction should split the math-rendering and workflow panels out of the initial client graph.
- Lighthouse writes a valid report but exits non-zero on Windows because Chrome launcher cannot remove its temporary profile directory after shutdown (`EPERM`).
