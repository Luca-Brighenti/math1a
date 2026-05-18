# Lighthouse Audit

Stage: 5.3 performance and accessibility audit.

Target:

- Local production server: `http://localhost:3002`
- Command:

```powershell
New-Item -ItemType Directory -Force -Path .tmp2 | Out-Null
$env:TEMP = (Resolve-Path .tmp2).Path
$env:TMP = (Resolve-Path .tmp2).Path
npx lighthouse http://localhost:3002 --output=json --output-path=.lighthouse-stage5.json --chrome-flags="--headless --no-sandbox --disable-dev-shm-usage" --only-categories=performance,accessibility,best-practices --quiet
```

Result:

| Category       | Score |
| -------------- | ----- |
| Performance    | 96    |
| Accessibility  | 100   |
| Best Practices | 96    |

Key timings:

| Metric                         | Value   |
| ------------------------------ | ------- |
| First Contentful Paint         | 0.8 s   |
| Largest Contentful Paint       | 2.4 s   |
| Largest Contentful Paint exact | 2466 ms |
| Total Blocking Time            | 150 ms  |
| Time to Interactive            | 3.2 s   |
| Cumulative Layout Shift        | 0.014   |
| Total byte weight              | 337 KiB |

Initial JavaScript check:

| Bundle set                       | Raw       | gzip      | brotli    |
| -------------------------------- | --------- | --------- | --------- |
| Modern browser script tags       | 682.0 KiB | 199.5 KiB | 172.0 KiB |
| All script tags including legacy | 792.0 KiB | 238.2 KiB | 206.4 KiB |

Interpretation:

- The Lighthouse category thresholds are met.
- The LCP budget is met in the final run at 2466 ms.
- The modern-browser initial JavaScript budget is met at 172.0 KiB brotli.
- The only measurement above 200 KiB is the all-script total when counting Next's `noModule` legacy chunk, which modern browsers do not execute.
