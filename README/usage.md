Import the module in the configuration of the site or module:

```yaml
module:
  imports:
    - path: github.com/faetools/module-i18n
```

Its script goes into the bundle of [module-js-bundler](https://github.com/faetools/module-js-bundler), so each page needs `{{ partial "footer/js" . }}`. It finds the translations by the links in the page's head, which [module-head](https://github.com/faetools/module-head) writes, or this:

```go-html-template
{{ range .AllTranslations }}
	<link rel="alternate" hreflang="{{ .Lang }}" href="{{ .Permalink }}">
{{ end }}
```

For a language menu, `T` translates the names English, German, French and Simplified Chinese into the language of the page:

```go-html-template
{{ range .AllTranslations }}
	<a href="{{ .RelPermalink }}">{{ T .Language.Params.languageName }}</a>
{{ end }}
```
