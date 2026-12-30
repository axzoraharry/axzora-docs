<nav class="site-nav" aria-label="Primary">
  <a href="{{ '/' | relative_url }}"{% if page.url == '/' or page.url == '/index.html' %} aria-current="page"{% endif %}>Home</a>
  <span class="nav-sep" aria-hidden="true">·</span>
  <a href="{{ '/services/' | relative_url }}"{% if page.url == '/services/' %} aria-current="page"{% endif %}>Services</a>
  <span class="nav-sep" aria-hidden="true">·</span>
  <a href="{{ '/docs/' | relative_url }}"{% if page.url == '/docs/' %} aria-current="page"{% endif %}>Docs</a>
  <span class="nav-sep" aria-hidden="true">·</span>
  <a href="{{ '/releases/' | relative_url }}"{% if page.url == '/releases/' %} aria-current="page"{% endif %}>Releases</a>
  <span class="nav-sep" aria-hidden="true">·</span>
  <a href="{{ '/contact/' | relative_url }}"{% if page.url == '/contact/' %} aria-current="page"{% endif %}>Contact</a>
</nav>
