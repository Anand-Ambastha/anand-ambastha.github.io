# Changelog

All notable changes to this site, newest first. Dates are 2026. Each release is also a git tag; the full commit list is in `git log`.

## v1.7 - 31 Oct
- Christmas theme: four swaying stockings under the header and a lit Christmas tree with gifts at the foot of each page (stockings hidden on phones).
- Christmas and New Year themes now show on every page, not only the home page and blog index.
- New Year theme for the home page and blog index: gold stars along the top, drifting confetti, soft fireworks and a "Happy New Year 2027" note. Starts when Christmas ends (26 Dec 03:00 IST) and runs through 3 Jan, then switches itself off (assets/js/newyear.js).
- Christmas theme now starts on 8 Dec (was 24 Dec) and still ends 26 Dec 03:00 IST.
- CV: header now links the personal website (LinkedIn, GitHub and Website shown as short links).
- CV: publications section now follows the website headings (Published and accepted, Manuscripts under review, Thesis and reports, Presentation slides) and adds the SocProS paper, the three manuscripts and the reports.
- Blog posts: a web address alone on a line now becomes a link (YouTube ones read "Watch the video" and play the whole video in the built-in player). The school folder carries the line "Independent takeaways by Anand Kumar. Not affiliated with or endorsed by the SwissMAP Research Station."
- Blog folders: each school folder has a Copy link button and its own share picture (plain text on the starry background, naming the SwissMAP Research Station). The links are blog/qkd-school/, blog/qkd-school/2025/ and blog/qkd-school/2026/ (small pages that carry the preview and send the visitor on); the plain blog/#qkd-school, #qkd-school-2025 and #qkd-school-2026 links also work. Opening one skips the city intro, opens the folder and scrolls to it. Built by scripts/build_folders.py.
- Bumped the stylesheet version on every page so browsers load the new styles instead of an old cached copy.
- Blog: new collapsible folder "Quantum Key Distribution Annual School" with 2025 and 2026 folders inside, both showing "Coming soon. Stay tuned." until posts are added. A post goes in a folder by setting `category: school-2025` or `school-2026`.
- Publications: new "Manuscripts under review" section with SCALE-Q, the climatology-aware channel modeling paper and the verify-in-the-loop surrogate optimization paper, each with an Under review badge.
- Publications: removed the written "If you use this work, please cite it" line under the micro project report; the Cite button now carries the citation.
- Marked the CMU 11-785 paddy project as audited (Publications entry and its citation, Projects card, blog post).
- Publications: every entry has a Cite button that opens a dialog with a format dropdown (APA 7, MLA 9, Chicago 17, Harvard, IEEE, Vancouver, ACS, BibTeX, RIS) and a copy button; it remembers the last format used (assets/js/cite.js; the data sits in the page).
- Publications: "Kumar, A." is bold and white everywhere it appears, including the "please cite" line, and "Ambastha, A." on the paddy report.
- Publications: the FiO+LS poster entry now says it is accepted for paper publication.
- Publications: added a "View the poster" button to the FiO+LS 2026 poster entry (Climatology-Aware Satellite Optical Channel Model), opening the poster in the viewer at original size.
- Visitor counter in the footer of every page (abacus counter service; each browser counted once, nothing shown if the service is unreachable). Privacy page updated to say so.
- No em dashes anywhere on the site: checked every page, post, script and hosted file; the one left (a sentence in the DCN lab report PDF) is now written with commas.
- Home: the university name links to ipu.ac.in, styled like the surrounding text (no blue, no underline).
- Home info boxes redesigned as four minimal columns: a thin line with a short blue highlight on top, a small blue label, a bold main line and muted details. Two columns on tablets, one on phones.
- Home info strip, Now: added the Centre for Applied Research in Electronics, IIT Delhi.
- Home info strip: removed CGPA and the degree title; shows Electronics and Communication Engineering with a Minor in Artificial Intelligence and Machine Learning, university on its own line.
- Removed the pasted LinkedIn hashtag line from the six "Quantum Networks Under the Lens" posts (it rendered as a second main heading). The micro project report is now offered as "View the report", opening in the built-in viewer with no download button, like the poster.
- Home page Writing section now always shows the latest technical posts; personal and fun posts no longer appear there.
- PDFs: every PDF on the site now opens in a built-in viewer on the same page (pdf.js, served from this site, no outside requests); zoom, fit width and Escape to close. The CV download buttons still download. The paddy project report is now hosted here instead of linking to GitHub.
- Christmas theme for the home page and blog index only: string lights along the top, soft snowfall, a red and green glow and a short "Merry Christmas" note. Active 24 Dec 2026 18:00 IST to 26 Dec 2026 03:00 IST, and Santa in his sleigh flying across the page every minute, then it switches itself off (assets/js/christmas.js, loaded from moon.js).
- Added ORCID (0009-0009-6076-6888) to the footer links on every page, the contact page and the structured data.
- Share previews: every blog post has its own 1200x630 preview image (scripts/build_og.py, assets/img/og/); post pages point og:image and twitter:image at it.
- Video: YouTube links stay as links; clicking one opens a pop-up player on the same page (muted at start). Privacy policy updated.
- PDFs: every PDF except the CV now has a "Please cite" line with its source repository (and the DOI where there is one) on every page; the slides PPTX has it on every slide.
- Blog: new "Personal and fun" group at the bottom of the Blog page (category: personal); the Aayush post moved there.
- Site search: a Search button in the top bar (or press /) over a prebuilt index; run scripts/build_search.py after changing pages or posts.
- CV: micro project added to Projects (page 3 of the PDF), nothing else changed.
- Thesis and reports: poster merged into the micro project report entry as a "View the poster" link.
- Blog: the Aayush story is now its own My thoughts post, linked from the project post.
- Projects: micro project entry links to its blog write-up.
- Blog: new project post on the SNS-TF-QKD micro project (OptiSystem, Python pipeline, Verilog sifter core).
- Coursework: Half-Wave Dipole Antenna card (Dr. Rajiv Nehra, CST within 2% error) with source and results PDF. GitHub link stamped in the footer of every page of the results PDF.
- TF-QKD / FSO Research Framework dated Jun 2026 – Dec 2026.
- Micro project slides: DOI added to every slide; files renamed to Micro_Project_SNS_TF_QKD_Slides.
- Thesis and reports: "please cite" line with the DOI under the micro project report. The DOI is also stamped in the footer of every page of the report PDF.
- Micro project report: Zenodo DOI link (10.5281/zenodo.24390550) on Projects and Thesis and reports.
- Micro project: slides under Presentation slides (view and PPTX download, roll numbers removed) and the FPGA source repository linked from Projects and Thesis and reports.
- Projects and Publications (thesis and reports): the SNS-TF-QKD B.Tech micro project report (PDF, enrollment numbers removed) and its A3 poster (a small entry right below the report), which opens in a view-only viewer with zoom and pan and has no download link (assets/js/viewer.js, loaded from moon.js).
- Projects: the VibeSense, VeriSure AI and DeepSpeak cards have their demo videos, played inside the site. Videos start muted.
- Video: any YouTube link on a page plays inside the site (a click-to-play player, or a pop-up player for links inside a sentence), using youtube-nocookie.com and loading nothing from YouTube until play is pressed (assets/js/yt.js). Privacy policy updated.
- Publications, Thesis and reports: the DRDO SAG internship report (QSAFire), first 17 pages only, with a note that the full report is classified under the organisation's policy and can be shared for reading on an appropriate request.
- Research: the IIT Delhi internship is dated Jun 2026 – Dec 2026.
- Research: the IIT Delhi TF-QKD project links its GitHub repo (tfqkd-fso-turbulence).
- Diwali: a subtle warm glow, a few rising sparks, a ring of small lights that turns with the moon as you scroll, and a short "Happy Diwali" note. It switches itself off at 07:00 IST on 9 Nov 2026 (assets/js/diwali.js, loaded from moon.js).
- Coursework: every card carries a B.Tech tag, so M.Tech or PhD work can be tagged the same way later.
- Coursework: the Speech Signal card also links to all the Signals and Systems lab practicals on GitHub.
- Home: the info strip shows CGPA on its own line and the Leading row is aligned.
- Coursework: smaller side-by-side cards, and added the Control Systems Lab (13 experiments, MATLAB and Python) with its GitHub link.
- Coursework entries cut down to a title, one short line and links (no write-ups).
- Coursework: added the Digital Signal Processing Lab (14 MATLAB and Python experiments) with a link to its GitHub repo.
- Blog feed: added the BVP Optica repost about the CQT IIIT-Delhi visit (Qiskit Fall Fest 2026).
- Coursework: Speech Signal project is marked as submitted to Prof. Parshuram Patel; the section intro tells QKD visitors it is not meant for them.
- DCN final project: link to the simulation results (CSV, console output and nine FlowMonitor XML files). The NS-3 source file `mini-project11.cc` is not in the site yet.
- Projects, Coursework: the DCN lab is now one entry, its final project, with a link to all the lab practicals on GitHub. Added the DCN final lab project (DropTail vs RED vs CoDel in NS-3) with its report PDF. The roll number on the cover page is blacked out in the hosted copy.
- Projects page: new "Coursework" section with the Data Communication and Networking lab (NS-3), the Speech Signal Analysis FFT project and the Analog Electronics common-emitter amplifier project.
- Home page: a quiet "Open to research internships, January to April 2027" line under the facts strip.

## v1.6 - 19 Oct
- Contact page: "Open to" line for research internships, Jan to Apr 2027. Remove or update it once the dates pass.
- Blog "From LinkedIn": added the portfolio-launch post and the Photonics Spectrum 2026 post.

## v1.5 - 18 Oct
- Blog page: a 3D street scene where every post lives in its own building. Picking a post (or a building) flies the camera to that building and opens the post on its wall. Needs WebGL; without it the normal post list is shown.
- The street model is in `assets/city/`; the scene code is built from `scripts/city/` into `assets/js/city.bundle.js`.
- The city is now the whole Blog page background (replacing the moon there); posts open on the building's wall over the page. The switch above the list is a "City background / Moon" theme toggle.
- Blog intro: the first visit in a session zooms into a moon crater ("Want to know my thoughts? Let's enter the city") before the city appears. A switch above the scene turns the 3D city off and back to the plain post list; the choice is remembered.
- Moon credit (RenderX, CC BY 4.0) credited on the Privacy policy page, the README and the brand guide (not on the front pages).
- Background moon now rotates with scroll, uses a real lunar texture, and is larger.

## v1.4 - 18 Oct
- Coursework on the About page now includes Control Systems and Microelectronics.

## v1.3 - 18 Oct
- Fixed: stars, moon and satellite were hidden behind the page background; they show again.
- BVP Optica role now links to bvpoptica.com (home and About).

## v1.2 - 17 Oct
- Added a privacy policy page, linked from every footer and listed in the sitemap.
- Added keywords meta to every public page, and structured data to the CV page.
- Tried a browser-based post editor (`/admin/`) and reverted it; posts are still added as Markdown in `posts/`.

## v1.1 - 15 Oct
- Look: serif italic wordmark with an "aka" line, subtle moon and drifting satellite, photons along the hero link path, card polish.
- Brand: `theme/` folder with design tokens and a brand guide; planet-and-orbit favicon set.
- SEO: name variants and QKD keywords in the home title, description and structured data.
- Cross-browser: `-webkit-backdrop-filter`, glass fallback, no-JS blog list, browser support table in the README.
- Content: SocProS 2025 and CRC Press chapters, ANTS 2025 note, supervisors linked, report numbers used in the paddy and OptiSystem posts, QSAFire dates, a draft how-to post.
- Links: Google Scholar and ResearchGate in the footer and structured data.
- Blog: each post has its own page, RSS feed, build script (`scripts/build_posts.py`), LinkedIn series.
- Site moved to the user site https://anand-ambastha.github.io/.

## v1.0 - 14 Oct
- First release: portfolio with Research, Projects, Publications, Blog, Contact and CV pages.
- Black starfield design with glass UI, folder-per-page URLs, search and social-sharing metadata.
- Project write-ups: QSAFire, SateSim, BB84 constellation simulator, paddy stress classifier, OptiSystem prototype, early AI projects.
- Phone number kept off the site; CV PDF is redacted.
