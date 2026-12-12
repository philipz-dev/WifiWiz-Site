# WifiWiz website

Static website intended for a separate public GitHub Pages repository. The WifiWiz app source can remain private.

## Support form

The form deliberately contains no support email address. Before publishing, create a form endpoint (recommended: Formspree or a small Cloudflare Worker) that forwards submissions to `philip.zvar@gmail.com`, then set the endpoint in `support.html`:

```html
<form id="support-form" data-endpoint="https://…">
```

Do not commit provider credentials. The public endpoint identifier is expected to be visible in a static site; secret keys must remain in the provider or worker environment.

## Local preview

Serve this directory with any static HTTP server. Opening files directly also works except for form submission.
