---
title: "BC Blog"
---
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BC Blog — Tulsidas Biradar</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{{ '/assets/css/style.css' | relative_url }}" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="{{ '/' | relative_url }}" class="brand">Tulsidas Biradar</a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="{{ '/' | relative_url }}#featured">Featured</a>
        <a href="{{ '/blog/' | relative_url }}">BC Blog</a>
        <a href="{{ '/course.html' | relative_url }}">Course Site</a>
        <a href="{{ '/' | relative_url }}#about">About</a>
      </nav>
    </div>
  </header>

  <main class="container subpage-main">
    <a class="back-link" href="{{ '/' | relative_url }}">&larr; Back to home</a>
    <section class="floating-card subpage-card">
      <div class="subpage-header">
        <div>
          <p class="card-meta">BC Blog &middot; Markdown posts in blog/</p>
          <h1>Getting Started with Business Central</h1>
          <p class="subpage-subtitle">Click any article title below to open its full post page, or search by topic.</p>
        </div>
        <a class="btn-secondary" href="https://techwithdas.blogspot.com/" target="_blank" rel="noopener noreferrer">Open Blogspot &nearr;</a>
      </div>

      <form class="search-form" id="page-search-form" role="search">
        <input class="search-input" id="page-search-input" type="text" placeholder="Search blog titles or topics (e.g. debugging, app.json, AL)..." aria-label="Search blog posts" />
        <button class="btn-primary" type="submit">Search</button>
      </form>

      <!-- Automatically lists every .md file inside blog/ with layout: post -->
      <div class="blog-list" id="blog-list">
        {% assign blog_pages = site.pages | where: "layout", "post" | sort: "date" | reverse %}
        {% for post in blog_pages %}
        <a class="blog-row" href="{{ post.url | relative_url }}" data-search-item data-kind="blog" data-search-text="{{ post.title | downcase | escape }}">
          <div>
            <div class="blog-row-title">{{ post.title }}</div>
            <div class="blog-row-meta">{{ post.date | date: "%Y-%m-%d" }}{% if post.read_time %} &middot; {{ post.read_time }}{% endif %}</div>
          </div>
          <span aria-hidden="true">&rarr;</span>
        </a>
        {% endfor %}
      </div>

      <div class="empty-state" id="search-empty" hidden>No matching blog posts found.</div>
    </section>
  </main>

  <script src="{{ '/assets/js/script.js' | relative_url }}"></script>
</body>
</html>
