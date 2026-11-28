(function () {
  const STORAGE_KEY = "mtm6303_final_checklist_26F_v1";

  const STEPS = [
    {
      id: "a2-folder-header",
      phase: "a2",
      phaseLabel: "Part 1 • Assignment 2 Base",
      title: "1. Theme Folder Name, Theme Header & Screenshots",
      desc: "Keep your theme folder named <code>cms2-project</code>, set Theme Name to <code>CMS II Project</code>, set Author to <code>Sneza M Drouin</code>, and include <code>screenshot.jpeg</code> plus a screenshot of your 4+ colour palette.",
      verify: "WP Admin → Appearance → Themes shows 'CMS II Project' by Sneza M Drouin with your Serbia flag screenshot.",
      fileLabel: "style.css",
      code: `/*\nTheme Name: CMS II Project\nAuthor: Sneza M Drouin\nDescription: Destination showcasing WordPress theme for Serbia.\nVersion: 1.0\nText Domain: cms2-project\n*/`
    },
    {
      id: "a2-php-comments",
      phase: "a2",
      phaseLabel: "Part 1 • Assignment 2 Base",
      title: "2. 3-Question Block Comments on All 6 Required PHP Files",
      desc: "Make sure <code>index.php</code>, <code>page.php</code>, <code>footer.php</code>, <code>header.php</code>, <code>functions.php</code>, and <code>front-page.php</code> each have a top comment answering: (1) what it does in the WP template hierarchy, (2) why it is a separate file, and (3) how it connects to other templates.",
      verify: "Check the top of all 6 PHP files in VS Code to confirm all three answers are present.",
      fileLabel: "front-page.php",
      code: `<?php\n/**\n * 1. Template hierarchy: Handles the static front page when set in Reading settings.\n * 2. Separate file: Separates homepage sections from standard inner page templates.\n * 3. Connections: Uses get_header(), get_footer(), and get_template_part().\n */`
    },
    {
      id: "a2-pages-images",
      phase: "a2",
      phaseLabel: "Part 1 • Assignment 2 Base",
      title: "3. At Least 4 Pages, Featured Images & 5+ Total Images",
      desc: "Publish Home plus at least 3 Serbia pages. Add a Featured Image to at least one inner page so <code>page.php</code> demonstrates <code>has_post_thumbnail()</code>, and include at least 5 images across the site.",
      verify: "Check a page with a featured image and a page without one to confirm dynamic titles, content, and images render properly.",
      fileLabel: "page.php",
      code: `<article <?php post_class(); ?>>\n  <header class="page-banner"><?php the_title('<h1>', '</h1>'); ?></header>\n  <?php if (has_post_thumbnail()) {\n    the_post_thumbnail('large');\n  } ?>\n  <?php the_content(); ?>\n</article>`
    },
    {
      id: "a2-breakpoints",
      phase: "a2",
      phaseLabel: "Part 1 • Assignment 2 Base",
      title: "4. Document Every @media Breakpoint in style.css",
      desc: "Add a comment above each <code>@media</code> query in <code>style.css</code> explaining the chosen breakpoint, what changes there, and why your Serbia layout needs it.",
      verify: "Test desktop, tablet (~768px), and mobile (~375px) widths with no horizontal overflow.",
      fileLabel: "style.css",
      code: `/* Breakpoint: 48rem (768px) and below.\n   Changes: Stacks the 3-column footer grid into a single column.\n   Why: Prevents narrow columns and horizontal scrolling on smaller screens. */\n@media (max-width: 48rem) {\n  .footer-columns {\n    grid-template-columns: 1fr;\n  }\n}`
    },
    {
      id: "a2-footer-phase1",
      phase: "a2",
      phaseLabel: "Part 1 • Assignment 2 Base",
      title: "5. Manual 3-Array Footer Evidence in footer-phase1.php",
      desc: "Keep <code>footer-phase1.php</code> in <code>cms2-project/</code> as documentation: 3 columns of Serbia links in 3 PHP arrays, looped with <code>foreach</code>, with an HTML comment above each column.",
      verify: "Confirm footer-phase1.php exists inside cms2-project/ alongside footer.php.",
      fileLabel: "footer-phase1.php",
      code: `<?php\n// Documentation copy of Assignment 2 Phase 1 manual footer.\n$places = [\n  ['label' => 'Belgrade Fortress', 'url' => 'https://www.beogradskatvrdjava.co.rs/'],\n  ['label' => 'Novi Sad', 'url' => 'https://novisad.travel/'],\n];\n?>\n<footer class="site-footer">\n  <!-- Column 1: Places in Serbia -->\n  <section>\n    <h2>Places</h2>\n    <ul>\n      <?php foreach ($places as $link) : ?>\n        <li><a href="<?php echo esc_url($link['url']); ?>"><?php echo esc_html($link['label']); ?></a></li>\n      <?php endforeach; ?>\n    </ul>\n  </section>\n</footer>`
    },
    {
      id: "fp1-font-bootstrap",
      phase: "fp1",
      phaseLabel: "Part 2 • Final Project 1",
      title: "6. Enqueue Google Font & Bootstrap with Comment in functions.php",
      desc: "Load Bootstrap and your Google Font (<code>Lora</code>) via <code>wp_enqueue_style()</code> in <code>functions.php</code>, and add a comment above the font enqueue explaining which font you chose, why it fits Serbia's identity, and how it is loaded.",
      verify: "Refresh front end and inspect computed heading font and Bootstrap classes.",
      fileLabel: "functions.php",
      code: `function serbia_assets() {\n    wp_enqueue_style('bootstrap', 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css', [], '5.3.8');\n\n    /* Font: Lora from Google Fonts.\n       Fit: Editorial serif styling suits Serbia's historic architecture and cultural content.\n       Loading: Enqueued with wp_enqueue_style() as a dependency before serbia-style. */\n    wp_enqueue_style('serbia-font', 'https://fonts.googleapis.com/css2?family=Lora:wght@400;600&display=swap', [], null);\n\n    wp_enqueue_style('bootstrap-icons', 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css', [], '1.13.1');\n    wp_enqueue_style('serbia-style', get_stylesheet_uri(), ['bootstrap', 'serbia-font', 'bootstrap-icons']);\n}\nadd_action('wp_enqueue_scripts', 'serbia_assets');`
    },
    {
      id: "fp1-social-icons",
      phase: "fp1",
      phaseLabel: "Part 2 • Final Project 1",
      title: "7. Add 4+ Social Media Icon Links in header.php",
      desc: "Replace placeholder reference links in <code>header.php</code> with at least 4 social media icon links using a font icon library (Bootstrap Icons), <code>aria-hidden=\"true\"</code> on the icon, and clear <code>aria-label</code> text on each link.",
      verify: "Verify 4+ social icons appear in the header, each has an accessible name, and Tab focus works.",
      fileLabel: "header.php",
      code: `<div class="social-links" aria-label="Social media">\n  <a href="https://www.instagram.com/serbiatourism/" aria-label="Serbia Tourism on Instagram"><i class="bi bi-instagram" aria-hidden="true"></i></a>\n  <a href="https://www.youtube.com/@SerbiaTourism" aria-label="Serbia Tourism on YouTube"><i class="bi bi-youtube" aria-hidden="true"></i></a>\n  <a href="https://www.facebook.com/serbiatourism/" aria-label="Serbia Tourism on Facebook"><i class="bi bi-facebook" aria-hidden="true"></i></a>\n  <a href="https://x.com/serbiatourism" aria-label="Serbia Tourism on X"><i class="bi bi-twitter-x" aria-hidden="true"></i></a>\n</div>`
    },
    {
      id: "fp1-header-widget",
      phase: "fp1",
      phaseLabel: "Part 2 • Final Project 1",
      title: "8. Header Widget Area + Mandatory AI Critique",
      desc: "Prompt an AI coding assistant for widget registration/display code first, document what was outdated/wrong in <code>ai-dev-log.md</code>, and register/display the <code>Header</code> widget area (<code>id: header-area</code>) at the very top of <code>header.php</code>.",
      verify: "Add a widget in Appearance → Widgets → Header and confirm it shows above other header content; remove it and confirm no empty wrapper renders.",
      fileLabel: "functions.php + header.php",
      code: `// functions.php\nfunction serbia_widgets() {\n    register_sidebar([\n        'name'          => 'Header',\n        'id'            => 'header-area',\n        'before_widget' => '<section id="%1$s" class="widget %2$s">', 'after_widget'  => '</section>',\n        'before_title'  => '<h2 class="widget-title">', 'after_title'   => '</h2>',\n    ]);\n}\nadd_action('widgets_init', 'serbia_widgets');\n\n// Top of <header class="site-header"> in header.php\n<?php if (is_active_sidebar('header-area')) : ?>\n  <div class="header-widgets"><?php dynamic_sidebar('header-area'); ?></div>\n<?php endif; ?>`
    },
    {
      id: "fp1-testimonials",
      phase: "fp1",
      phaseLabel: "Part 2 • Final Project 1",
      title: "9. Dynamic Testimonials Array & Loop (3+ Testimonials)",
      desc: "Store at least 3 Serbia testimonials in a PHP array or array of arrays and loop through them with <code>foreach</code> inside <code>template-parts/testimonials.php</code>.",
      verify: "Refresh Home page and verify 3+ Serbia testimonials render dynamically.",
      fileLabel: "template-parts/testimonials.php",
      code: `<?php\n/**\n * a. Contains: Dynamic testimonials section for Serbia.\n * b. Why extracted: Keeps front-page.php clean and easier to maintain.\n * c. Called from: front-page.php via get_template_part('template-parts/testimonials').\n */\n$testimonials = [\n    ['name' => 'Milica K.', 'quote' => 'Sunset views from Kalemegdan Fortress over the rivers were memorable.'],\n    ['name' => 'Stefan D.', 'quote' => 'Great hospitality and local food across Belgrade and Novi Sad.'],\n    ['name' => 'Elena R.', 'quote' => 'Tara National Park offered unforgettable mountain viewpoints.'],\n];\n?>\n<section class="testimonials-section">\n  <h2>Visitor Stories</h2>\n  <?php foreach ($testimonials as $item) : ?>\n    <figure>\n      <blockquote><p><?php echo esc_html($item['quote']); ?></p></blockquote>\n      <figcaption><?php echo esc_html($item['name']); ?></figcaption>\n    </figure>\n  <?php endforeach; ?>\n</section>`
    },
    {
      id: "fp1-cards-template-parts",
      phase: "fp1",
      phaseLabel: "Part 2 • Final Project 1",
      title: "10. 6 Personalized Bootstrap Cards + 2 Documented Template Parts",
      desc: "Add a 6-card Bootstrap section styled with your Serbia palette and ensure you have 2 custom template parts with comments answering (a) what it contains, (b) why extracted, and (c) where called from.",
      verify: "Check 6 cards on Home across mobile, tablet, and desktop widths and test card links.",
      fileLabel: "template-parts/cards.php",
      code: `<?php\n/**\n * a. Contains: 6 Bootstrap cards highlighting Serbia destinations and travel topics.\n * b. Why extracted: Separates card layout from front-page.php for maintainability.\n * c. Called from: front-page.php via get_template_part('template-parts/cards').\n */\n$cards = [\n    ['title' => 'Belgrade', 'text' => 'Historic fortress walls and lively neighbourhoods.', 'path' => '/belgrade/'],\n    ['title' => 'Novi Sad', 'text' => 'Petrovaradin sights and Danube riverside walks.', 'path' => '/novi-sad/'],\n    ['title' => 'Tara Park', 'text' => 'Forest trails and Drina River viewpoints.', 'path' => '/nature/'],\n    ['title' => 'Food & Drink', 'text' => 'Traditional dishes, bakeries, and local specialties.', 'path' => '/food/'],\n    ['title' => 'Monasteries', 'text' => 'Historic architecture and cultural heritage.', 'path' => '/heritage/'],\n    ['title' => 'Getting Around', 'text' => 'Practical travel tips for visiting Serbia.', 'path' => '/travel/'],\n];\n?>\n<section class="cards-section">\n  <h2>Explore Serbia</h2>\n  <div class="row g-4">\n    <?php foreach ($cards as $card) : ?>\n      <div class="col-12 col-md-6 col-lg-4">\n        <article class="card h-100">\n          <div class="card-body">\n            <h3 class="card-title"><?php echo esc_html($card['title']); ?></h3>\n            <p class="card-text"><?php echo esc_html($card['text']); ?></p>\n            <a class="btn btn-primary" href="<?php echo esc_url(home_url($card['path'])); ?>">Read more</a>\n          </div>\n        </article>\n      </div>\n    <?php endforeach; ?>\n  </div>\n</section>`
    },
    {
      id: "fp1-footer-menus",
      phase: "fp1",
      phaseLabel: "Part 2 • Final Project 1",
      title: "11. Register & Display 3 WordPress Footer Menus",
      desc: "Keep <code>footer-one</code>, <code>footer-two</code>, and <code>footer-three</code> registered in <code>functions.php</code> and rendered via <code>wp_nav_menu()</code> in <code>footer.php</code>, then assign 3 separate menus in Appearance → Menus.",
      verify: "Edit a link in one footer menu in WP Admin and confirm only that column changes on the site.",
      fileLabel: "footer.php",
      code: `<footer class="site-footer">\n  <div class="footer-columns">\n    <?php foreach ([\n      'footer-one'   => 'Places',\n      'footer-two'   => 'Plan a visit',\n      'footer-three' => 'Resources'\n    ] as $location => $heading) : ?>\n      <section>\n        <h2><?php echo esc_html($heading); ?></h2>\n        <?php wp_nav_menu([\n          'theme_location'       => $location,\n          'container'            => 'nav',\n          'container_aria_label' => $heading,\n          'fallback_cb'          => false,\n        ]); ?>\n      </section>\n    <?php endforeach; ?>\n  </div>\n</footer>\n<?php wp_footer(); ?>\n</body>\n</html>`
    },
    {
      id: "sub-ai-dev-log",
      phase: "submit",
      phaseLabel: "Part 3 • Logs & ZIP Submission",
      title: "12. Update ai-dev-log.md (4+ A2 & 4+ FP1 Entries, 50–100 Words Each)",
      desc: "Update <code>ai-dev-log.md</code> in <code>cms2-project/</code> using the 5-column table, including the Header Widget AI Critique, an AI mistake/correction entry, and a feature built without AI (each entry 50–100 words).",
      verify: "Check word counts (50–100 words per entry) and all required entries before zipping.",
      fileLabel: "ai-dev-log.md",
      code: `| Section | Prompt Used | What AI Generated | What You Changed & Why | What You Wrote Yourself |\n| :--- | :--- | :--- | :--- | :--- |\n| Header Widget Area | "Generate WordPress code for a Header widget area." | Suggested sidebar code without checking is_active_sidebar(). | Added is_active_sidebar('header-area') so empty markup is not output. | Placed the check at the top of header.php and tested adding/removing widgets. |`
    },
    {
      id: "sub-zip-video",
      phase: "submit",
      phaseLabel: "Part 3 • Logs & ZIP Submission",
      title: "13. Test-Extract ZIP File & Submit Video Presentation URL",
      desc: "Create a <code>.zip</code> file (not <code>.rar</code>) containing <code>cms2-project/</code>, updated <code>ai-dev-log.md</code>, and palette screenshot, extract it to verify nothing is broken, and paste your video presentation URL + site URL in the submission comment.",
      verify: "Extract the ZIP into a test folder and check the video link in an incognito window.",
      fileLabel: "Submission Checklist",
      code: `- ZIP file contains cms2-project/ + updated ai-dev-log.md + palette screenshot\n- Extracted ZIP tested cleanly\n- Submission comment includes site URL and accessible video presentation URL`
    }
  ];

  let state = { checked: {}, notes: {} };
  let currentFilter = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          checked: parsed && parsed.checked ? parsed.checked : {},
          notes: parsed && parsed.notes ? parsed.notes : {}
        };
      }
    } catch (e) {
      state = { checked: {}, notes: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors
    }
    updateProgress();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateProgress() {
    const total = STEPS.length;
    const done = STEPS.filter(s => !!(state.checked && state.checked[s.id])).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const labelEl = document.getElementById("progress-label");
    const pctEl = document.getElementById("progress-percent");
    const fillEl = document.getElementById("progress-fill");
    const allEl = document.getElementById("count-all");
    const a2El = document.getElementById("count-a2");
    const fp1El = document.getElementById("count-fp1");
    const subEl = document.getElementById("count-submit");

    if (labelEl) labelEl.textContent = `${done} / ${total} Completed`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (allEl) allEl.textContent = String(total);
    if (a2El) a2El.textContent = String(STEPS.filter(s => s.phase === "a2").length);
    if (fp1El) fp1El.textContent = String(STEPS.filter(s => s.phase === "fp1").length);
    if (subEl) subEl.textContent = String(STEPS.filter(s => s.phase === "submit").length);
  }

  function renderSteps() {
    const container = document.getElementById("steps-container");
    if (!container) return;

    const filtered = currentFilter === "all"
      ? STEPS
      : STEPS.filter(step => step.phase === currentFilter);

    container.innerHTML = filtered.map(step => {
      const isChecked = !!(state.checked && state.checked[step.id]);
      const noteText = (state.notes && state.notes[step.id]) || "";
      return `
        <article class="step-card ${isChecked ? "completed" : ""}" data-id="${escapeHtml(step.id)}" data-phase="${escapeHtml(step.phase)}">
          <div class="step-header">
            <input type="checkbox" class="step-checkbox" id="chk-${escapeHtml(step.id)}" ${isChecked ? "checked" : ""} aria-label="Mark ${escapeHtml(step.title)} complete" />
            <div class="step-meta">
              <span class="phase-tag">${escapeHtml(step.phaseLabel)}</span>
              <h2 class="step-title">${escapeHtml(step.title)}</h2>
              <p class="step-desc">${step.desc}</p>
              <div class="verify-box"><strong>Save → Refresh → Check:</strong> ${escapeHtml(step.verify)}</div>
              <div class="code-wrapper">
                <div class="code-topbar">
                  <span>${escapeHtml(step.fileLabel)}</span>
                  <button type="button" class="copy-btn" data-step="${escapeHtml(step.id)}">Copy Snippet</button>
                </div>
                <pre><code>${escapeHtml(step.code)}</code></pre>
              </div>
              <textarea class="notes-area" data-note="${escapeHtml(step.id)}" placeholder="Personal notes or test observations for this step...">${escapeHtml(noteText)}</textarea>
            </div>
          </div>
        </article>
      `;
    }).join("");

    document.querySelectorAll(".step-checkbox").forEach(box => {
      box.addEventListener("change", (e) => {
        const card = e.target.closest(".step-card");
        if (!card) return;
        const id = card.dataset.id;
        state.checked[id] = e.target.checked;
        card.classList.toggle("completed", e.target.checked);
        saveState();
      });
    });

    document.querySelectorAll(".notes-area").forEach(area => {
      area.addEventListener("input", (e) => {
        state.notes[e.target.dataset.note] = e.target.value;
        saveState();
      });
    });

    document.querySelectorAll(".copy-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const step = STEPS.find(s => s.id === btn.dataset.step);
        if (!step) return;
        try {
          await navigator.clipboard.writeText(step.code);
          const orig = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => { btn.textContent = orig; }, 1400);
        } catch (err) {
          btn.textContent = "Select & Ctrl+C";
        }
      });
    });

    updateProgress();
  }

  function init() {
    loadState();
    renderSteps();

    document.querySelectorAll(".tab-btn").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentFilter = tab.dataset.filter || "all";
        renderSteps();
      });
    });

    const exportBtn = document.getElementById("btn-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "mtm6303-checklist-backup.json";
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const importInput = document.getElementById("file-import");
    if (importInput) {
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result));
            if (imported && typeof imported === "object") {
              state = {
                checked: imported.checked || {},
                notes: imported.notes || {}
              };
              saveState();
              renderSteps();
            }
          } catch (err) {
            alert("Invalid backup JSON file.");
          }
        };
        reader.readAsText(file);
      });
    }

    const resetBtn = document.getElementById("btn-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Clear all checked items and saved notes?")) {
          state = { checked: {}, notes: {} };
          saveState();
          renderSteps();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
