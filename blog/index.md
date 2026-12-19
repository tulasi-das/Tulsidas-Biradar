---
layout: null
title: "BC Blog"
---
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BC Blog — Tulsidas Biradar</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/css/style.css" />
  <script>(function(){try{if(localStorage.getItem('tulsidas-theme')==='dark'){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();</script>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="../" class="brand">Tulsidas Biradar</a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="../#featured">Featured</a>
        <a href="./">BC Blog</a>
        <a href="../course.html">Course Site</a>
        <a href="../#about">About</a>
        <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch to dark mode" title="Toggle light/dark theme">
          <svg class="icon-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <svg class="icon-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        </button>
      </nav>
    </div>
  </header>

  <main class="container subpage-main">
    <a class="back-link" href="../">&larr; Back to home</a>
    <section class="floating-card subpage-card">
      <div class="subpage-header">
        <div>
          <p class="card-meta">BC Blog</p>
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
        <a class="blog-row" href="{{ post.name | replace: '.md', '.html' | prepend: './' }}" data-search-item data-kind="blog" data-search-text="{{ post.title | downcase | escape }}">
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

  <script src="../assets/js/script.js"></script>
</body>
</html>
