---
title: "Tulsidas Biradar"
description: "A personal corner for Business Central learning paths, technical videos, and blogs worth exploring."
---
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tulsidas Biradar</title>
  <meta name="description" content="A personal corner for Business Central learning paths, technical videos, and blogs worth exploring." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/css/style.css" />
  <script>(function(){try{if(localStorage.getItem('tulsidas-theme')==='dark'){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();</script>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand">Tulsidas Biradar</a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#featured">Featured</a>
        <a href="#about">About</a>
        <a href="#useful-links">Links</a>
        <a href="#contact">Contact</a>
        <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch to dark mode" title="Toggle light/dark theme">
          <svg class="icon-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <svg class="icon-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        </button>
      </nav>
    </div>
  </header>

  <main id="top" class="container page-main">
    <section class="intro">
      <h1>Courses, Videos, and references</h1>
      <p>A personal corner for Business Central learning paths, technical videos, and blogs worth exploring.</p>
    </section>

    <div class="main-grid">
      <!-- Left: Horizontally scrollable rounded floating cards -->
      <section id="featured" class="cards-column" aria-label="Featured posts and courses">
        <div class="section-bar">
          <h2 class="section-label">Featured</h2>
          <div class="scroll-controls">
            <button type="button" class="scroll-btn" id="scroll-left" aria-label="Scroll cards left">&larr;</button>
            <button type="button" class="scroll-btn" id="scroll-right" aria-label="Scroll cards right">&rarr;</button>
          </div>
        </div>

        <div class="card-shelf" id="card-shelf">
        <!-- CARD 1: Copy this <a> block to add another linked card -->
        <a class="floating-card post-card" href="https://www.youtube.com/playlist?list=PL7Q9Mf55uBuyUvlVgPhD244n2lpXHeKB4" target="_blank" rel="noopener noreferrer" aria-label="Open Zero-To-Hero BC Course">
          <div class="post-card-media">
            <img src="./images/bc-course.jpg" alt="Zero-To-Hero BC Course" loading="lazy" />
          </div>
          <div class="post-card-body">
            <p class="card-meta">Course · YouTube Playlist · AL Programming</p>
            <h2 class="card-title">Zero-To-Hero BC Course</h2>
            <p class="card-summary">This Zero To Hero: Business Central AL Programming course, led by Technical Consultant Tulasidas Biradar, is a comprehensive, hands-on series designed to transform you from a complete beginner into a proficient developer in Microsoft Dynamics 365 Business Central.</p>
            <span class="card-action">Watch playlist <span aria-hidden="true">&nearr;</span></span>
          </div>
        </a>

        <!-- CARD 2: Links to local page ./blog/ -->
        <a class="floating-card post-card" href="./blog/" aria-label="Open BC Blog">
          <div class="post-card-media">
            <img src="./images/blog-spot.jpg" alt="BC Blog" loading="lazy" />
          </div>
          <div class="post-card-body">
            <p class="card-meta">Blog · 6 Articles · Markdown</p>
            <h2 class="card-title">BC Blog</h2>
            <p class="card-summary">Useful getting started blog for Business Central technical &amp; functional consultants.</p>
            <span class="card-action">Browse blog posts <span aria-hidden="true">&rarr;</span></span>
          </div>
        </a>

        <!-- CARD 3: Links to local page ./course.html -->
        <a class="floating-card post-card" href="./course.html" aria-label="Open Zero-To-Hero Course Site">
          <div class="post-card-media">
            <img src="./images/course-site.jpg" alt="Zero-To-Hero Course Site" loading="lazy" />
          </div>
          <div class="post-card-body">
            <p class="card-meta">Course Hub · 43 Videos · 23 PDF Notes · Assignments</p>
            <h2 class="card-title">Zero-To-Hero Course Site</h2>
            <p class="card-summary">Find all course videos in a structured order, along with hands-on assignments and downloadable PDF notes.</p>
            <span class="card-action">Explore course <span aria-hidden="true">&rarr;</span></span>
          </div>
        </a>
        </div>
      </section>

      <!-- Right: About card with portrait image and social icon links -->
      <aside id="about" class="floating-card about-card" aria-label="About the author">
        <div class="about-avatar">
          <img src="./images/profile.jpg" alt="Tulsidas Biradar" />
        </div>
        <div class="about-body">
          <p class="card-meta">About</p>
          <h2 class="about-name">Tulsidas Biradar</h2>
          <p class="about-role">Business Central Developer</p>
          <p class="about-bio">Business Central developer with a passion for teaching and sharing knowledge.</p>
          
        </div>
        <div class="about-divider"></div>
        <!-- Replace social URLs below with your own YouTube, LinkedIn, and GitHub links -->
        <div class="social-row" aria-label="Social links">
          <a class="social-icon" href="https://www.youtube.com/@tulasidasbiradar" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z"/></svg>
          </a>
          <a class="social-icon" href="https://www.linkedin.com/in/tulsidas-biradar-377b75177" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 .001-4.124 2.062 2.062 0 0 1-.001 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"/></svg>
          </a>
          <a class="social-icon" href="https://github.com/tulasi-das" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          </a>
        </div>
      </aside>
    </div>

    <!-- Bottom: Useful documentation links -->
    <section id="useful-links" class="useful-links" aria-label="Useful links">
      <div class="links-header">
        <h2>Useful Links</h2>
        <p>Reference documentation and tools worth bookmarking.</p>
      </div>
      <div class="links-list">
        <!-- LINK: Duplicate this <a> block to add more useful docs -->
        <a class="link-row" href="https://tulasi-das.github.io/ZeroToHero-Business-Central-AL/" target="_blank" rel="noopener noreferrer">
          <div class="link-row-text">
            <span class="link-title">Zero-to-Hero Course Site</span>
            <span class="link-desc">Companion site and structured roadmap for the Business Central AL Programming course.</span>
          </div>
          <div class="link-row-meta">
            <span>tulasi-das.github.io</span>
            <span aria-hidden="true">&nearr;</span>
          </div>
        </a>

        <!-- LINK: Duplicate this <a> block to add more useful docs -->
        <a class="link-row" href="https://learn.microsoft.com/en-us/credentials/certifications/d365-business-central-developer-associate/?practice-assessment-type=certification" target="_blank" rel="noopener noreferrer">
          <div class="link-row-text">
            <span class="link-title">Learning Path for MB-820</span>
            <span class="link-desc">Official Microsoft Dynamics 365 Business Central Developer Associate certification path and practice assessment.</span>
          </div>
          <div class="link-row-meta">
            <span>learn.microsoft.com</span>
            <span aria-hidden="true">&nearr;</span>
          </div>
        </a>

        <!-- LINK: Duplicate this <a> block to add more useful docs -->
        <a class="link-row" href="https://github.com/tulasi-das/CreateBCCotainer" target="_blank" rel="noopener noreferrer">
          <div class="link-row-text">
            <span class="link-title">Create Free BC Container — GitHub</span>
            <span class="link-desc">Scripts and repository to spin up a free local Business Central container for learning and testing.</span>
          </div>
          <div class="link-row-meta">
            <span>github.com</span>
            <span aria-hidden="true">&nearr;</span>
          </div>
        </a>

        <!-- LINK: Duplicate this <a> block to add more useful docs -->
        <a class="link-row" href="https://youtu.be/2uyVCIxTR2g?si=Cq8RwaIKEXt8Jvnw" target="_blank" rel="noopener noreferrer">
          <div class="link-row-text">
            <span class="link-title">Create Free BC Container — Video Guide</span>
            <span class="link-desc">Step-by-step YouTube walkthrough showing how to set up your free Business Central container.</span>
          </div>
          <div class="link-row-meta">
            <span>youtu.be</span>
            <span aria-hidden="true">&nearr;</span>
          </div>
        </a>
      </div>
    </section>

    <!-- Contact: FormSubmit sends messages to your inbox without showing the email address in the UI.
         Tip: After clicking "Activate Form" once, replace the email below with FormSubmit's random token URL to hide it from page source too. -->
    <section id="contact" class="contact-section" aria-label="Contact">
      <div class="floating-card contact-card">
        <div class="contact-info">
          <div>
            <p class="card-meta">Contact</p>
            <h2 class="contact-heading">Send a message</h2>
            <p class="contact-copy">Have a question about Business Central, AL development, the Zero-To-Hero course, or collaboration? Write a note here and I&apos;ll get back to you.</p>
          </div>
        </div>

        <form class="contact-form" id="contact-form" action="https://formsubmit.co/tulasidasbiradar1999@gmail.com" method="POST">
          <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <div class="contact-grid">
            <label class="contact-field">
              <span>Your Name</span>
              <input type="text" name="name" required placeholder="Full name" />
            </label>
            <label class="contact-field">
              <span>Your Email</span>
              <input type="email" name="email" required placeholder="you@example.com" />
            </label>
          </div>
          <label class="contact-field">
            <span>Subject</span>
            <input type="text" name="_subject" placeholder="Question about Business Central..." />
          </label>
          <label class="contact-field">
            <span>Message</span>
            <textarea name="message" rows="4" required placeholder="Write your message here..."></textarea>
          </label>
          <p class="contact-status" id="contact-status" hidden></p>
          <div class="contact-actions">
            <button type="submit" class="btn-primary" id="contact-submit">Send message</button>
          </div>
        </form>
      </div>
    </section>
  </main>

  <footer class="container site-footer">
    <p>&copy; 2026 Tulsidas Biradar &middot; Microsoft Dynamics 365 Business Central</p>
  </footer>

  <!-- Modal viewer opened when clicking any featured card -->
  <div class="modal-backdrop" id="card-modal" hidden>
    <div class="modal-dialog floating-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button type="button" class="modal-close" id="modal-close" aria-label="Close dialog">&times;</button>
      <div class="modal-media" id="modal-media"></div>
      <div class="modal-body">
        <p class="card-meta" id="modal-meta"></p>
        <h2 class="modal-title" id="modal-title"></h2>
        <div class="modal-text" id="modal-text"></div>
        <a class="modal-cta" id="modal-cta" href="#" target="_blank" rel="noopener noreferrer" hidden>Open link &rarr;</a>
      </div>
    </div>
  </div>

  <script src="./assets/js/script.js"></script>
</body>
</html>
