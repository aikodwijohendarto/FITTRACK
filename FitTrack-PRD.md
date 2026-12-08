# FitTrack Fitness Club Website
## Product Requirements Document

### 1. Document information

| Field | Value |
| --- | --- |
| Version and date | 1.0 · 1 December 2026 |
| Document state | Proposed requirements baseline for academic review |
| Product | Static, responsive, five-page informational and promotional website |
| Audience | Student developer, content reviewer, tester and project evaluator |
| Basis | Supplied FitTrack project brief |
| Acceptance authority | Project evaluator or designated reviewer |
| Evidence state | Implementation, website testing and approval are pending |

### 2. Revision history

| Version | Date | Change |
| --- | --- | --- |
| 1.0 | 1 December 2026 | Initial specification, including scope, acceptance gates and verification plan. |

### 3. Project overview

FitTrack introduces a fitness club to people deciding whether to visit. A visitor can move from an overview of the club to a description of equipment or training, compare membership terms, then find a way to contact the club. The site can be distributed as a folder and reviewed offline for a university HTML and CSS project.

### 4. Product objectives

| Objective | Observable outcome |
| --- | --- |
| Establish a professional identity | Every page identifies FitTrack and follows one visual system. |
| Introduce facilities and training | Home summarizes services and trainers. Facilities explains equipment by activity. |
| Explain the club’s approach | About distinguishes background, values, mission, vision and philosophy. |
| Support membership decisions | A visitor can compare sample packages by term, price and benefits. |
| Support a visit or enquiry | Contact distinguishes available channels and directions from details awaiting confirmation. |
| Deliver consistent access | Visitors can reach every page on a phone, by keyboard and from a local copy. |
| Demonstrate web fundamentals | The evaluator can inspect semantic structure, shared CSS, responsive layout and native links without a build step. |

### 5. Target users

These are design assumptions derived from the brief. User research has not been supplied.

| Group | Goal and information needed | Expected interaction | Usability need |
| --- | --- | --- | --- |
| Prospective member | Decide if the club warrants a visit using an overview of atmosphere, services and fees. | Scan Home, open About or Membership, then Contact. | Descriptive next steps and consistent page names. |
| Beginner | Understand training options, trainer roles and equipment purposes. | Read Home highlights and follow the Facilities link. | Plain-language explanations alongside equipment names. |
| Experienced gym user | Assess the range of weights, machines and training spaces. | Scan facility categories and inspect captioned images. | Specific equipment descriptions in scannable sections. |
| Package shopper | Compare costs and inclusions on the same basis. | Read package cards, compare terms and enquire. | Explicit currency, billing basis and consistent attribute order. |
| Visitor planning contact | Find hours, directions or a direct channel. | Open Contact from any page and select an available action. | Readable text, keyboard-operable links and clear missing-data labels. |

### 6. Product scope

**Required.** Exactly five HTML pages, shared navigation and footer, all functional and quality requirements below, local assets or approved placeholder treatments, and a README. All catalogued requirements have Must priority. “May” indicates a presentation choice outside the acceptance baseline.

**Optional presentation.** Additional facility examples, supporting photography, static directions or an approved external map link may enrich an existing page. These additions use the same verification and sample-label rules as required content.

**Excluded.** Registration, login, authentication, authorization, profiles, admin and member dashboards, databases, backend services, REST APIs, JavaScript functionality, membership purchasing, payment processing, booking transactions, dynamic content management, server-side form submission, real-time notifications and user-generated content are outside scope.

**Boundary.** The website displays information and can hand off to an external mail, phone or social application. Delivery of an enquiry, availability of an account and completion of an external action fall outside website acceptance. The academic implementation is limited to the stack in §12.

### 7. Functional requirements

The first column gives each requirement’s permanent ID. The interaction column identifies the trigger. The behavior and acceptance columns define what a reviewer must observe.

| Requirement ID | Name | Visitor interaction | Required behavior | Priority | Acceptance criteria |
| --- | --- | --- | --- | --- | --- |
| FR-NAV-001 | Site navigation | Open any page and follow the primary navigation. | Show Home, About, Facilities, Membership and Contact in that order on every page. Mark the current destination visually and programmatically. | Must | From each page, all five relative links reach the designated files locally. Exactly one has aria-current="page" and a visible underline or equivalent shape. |
| FR-NAV-002 | Shared footer | Reach the end of any page. | Display the club name and a descriptive link to Contact in the same footer layout. | Must | The footer appears on all five pages and its contact link opens pages/contact.html from every directory. |
| FR-HOME-001 | Introduction and next steps | Open Home and choose a hero action. | Identify the club in the main headline, describe its offering, and provide primary “View memberships” and secondary “Explore facilities” links. | Must | One main headline, a supporting sentence and both labeled links appear in the hero. Each link opens the named page. |
| FR-HOME-002 | Club and facilities overview | Read below the hero. | Introduce the gym, link to About and feature at least two facility categories with a route to Facilities. | Must | Both categories match Facilities content. The introduction and facility section each provide a working descriptive link. |
| FR-HOME-003 | Training and trainers | Browse training options. | Describe at least two training services and present at least one trainer highlight with a role and area of focus. | Must | A visitor can identify what each service involves and who might deliver it. Unverified offerings and profiles are visibly labeled as illustrative. |
| FR-HOME-004 | Membership preview | Read the membership teaser. | Summarize at least one sample package and link to the full comparison. | Must | Every name, term or price repeated here agrees with Membership. The sample label is visible beside the preview. |
| FR-ABOUT-001 | Club identity and background | Open About Us. | Explain the club concept, intended audience and background, accompanied by a relevant image or an identified placeholder. | Must | The club is named and the narrative distinguishes illustrative material from confirmed facts. No unsupported founding dates, awards or credentials appear. |
| FR-ABOUT-002 | Purpose and approach | Scan the About sections. | Present mission, vision, core values and training philosophy using distinct headings. | Must | A reviewer can locate each topic, distinguish present purpose from future aspiration, and identify a practical example of the training philosophy. |
| FR-FAC-001 | Equipment and spaces | Browse Facilities by activity. | Describe strength machines, free weights, cardio equipment and functional training separately. Describe any additional illustrated amenity under its own label. | Must | Each required category names example equipment and explains its use in plain language. Additional amenities are verified or labeled as sample content. |
| FR-FAC-002 | Static gallery | Scroll through the gallery at wide and narrow widths. | Display captioned figures in a CSS grid that reflows in reading order. | Must | At least two distinct facility views or labeled visual placeholders have captions identifying the area. All captions and views are available without scripting, hover or modal controls. |
| FR-MEMBER-001 | Package cards | Read the Membership page. | Present at least two editable sample packages with distinct names, durations, prices, currencies and benefits. | Must | Each card states its price period or total term unambiguously, lists included benefits and is covered by a visible sample-data notice. |
| FR-MEMBER-002 | Compare and enquire | Compare the options and request details. | Align equivalent attributes across packages and provide a link to Contact for enquiries. | Must | The same comparison criteria appear for all packages. Text identifies each option independently of color. The enquiry link opens Contact and no control offers checkout or enrollment. |
| FR-CONTACT-001 | Visit information | Look for the gym location and hours. | Group the address, location guidance and opening hours under descriptive headings. | Must | Each field has verified content or an explicit pending-details label. Hours include applicable days when supplied. Location remains understandable without a map. |
| FR-CONTACT-002 | Direct contact actions | Choose email, phone or a social channel. | Use native mailto and tel links for approved details and descriptive links for verified social accounts. Render unavailable channels as labeled text. | Must | With missing details, no dummy links can be activated. With approved details, visible values match link targets and social links identify the destination. External handler availability is recorded separately. |

### 8. Non-functional requirements

| Requirement ID | Quality attribute | Required outcome and verification threshold |
| --- | --- | --- |
| NFR-RESP-001 | Responsive layout | At 320, 375, 768, 1024 and 1440 CSS pixels, all five pages fit the viewport without horizontal page scrolling. Navigation wraps visibly, columns stack before labels collide, images shrink proportionally and text stays readable. |
| NFR-USE-001 | Predictable navigation | Starting on Home, reach each other page in one navigation activation. Each page has a distinct document title and visible main heading. Link labels identify their destinations when read in context. |
| NFR-ACC-001 | Accessible structure and imagery | Declare English as the document language. Use header, nav, main and footer landmarks, one h1 and logically nested headings. Give informative images purpose-specific alternatives and decorative images empty alternatives. |
| NFR-ACC-002 | Keyboard and motion | Tab through links in reading order, activate with Enter and see focus throughout. Provide a skip-to-main link. All information is available without hover. Suppress nonessential transitions when reduced motion is requested. |
| NFR-ACC-003 | Contrast and enlargement | Require at least 4.5:1 contrast for ordinary text, 3:1 for large text (24 CSS px regular or 18.67 CSS px bold) and 3:1 for essential control boundaries and focus indicators against adjacent colors. At 200% browser zoom retain content and actions. |
| NFR-DES-001 | Shared visual design | Across all pages apply the palette, hierarchy, spacing, image and interaction rules in §11. Equivalent cards and actions share classes, alignment and state styling. |
| NFR-MAINT-001 | File responsibilities | Use the §14 tree, shared base and responsive styles, lowercase descriptive file names and relative asset references. Document replicated navigation, sample edits and dependency maintenance in README. |
| NFR-COMP-001 | Local and browser compatibility | Open index.html directly from the extracted folder offline, with scripting disabled, in current stable Chrome, Firefox and Edge. Required content, styling, assets and internal navigation work in each. Record versions at test time. |
| NFR-TECH-001 | Static technology boundary | Use semantic HTML5, CSS3 and Bootstrap 5 CSS grid and selected utilities. Apply custom styles after Bootstrap. The package and interactions satisfy every exclusion in §6 and §12. |
| NFR-PERF-001 | Asset delivery | Target a maximum of 350 KiB per raster image and 2 MiB of referenced local images and CSS per page, counting each unique file once. Supply image dimensions or aspect ratios, defer below-fold photographs with native lazy loading and load the hero normally. Required rendering uses zero remote requests. |
| NFR-CONTENT-001 | Content and asset integrity | For every image reference supply a working local file or use a styled text placeholder with no image request. Record asset origin and permitted use, and identify unverified business material as specified in §13. |
| NFR-QA-001 | Release evidence | Validate all five HTML documents without errors, document warning dispositions, demonstrate at least five meaningful HTML/CSS features and record evidence for every acceptance check before sign-off. |

### 9. Page-level specifications

| Page and visitor question | Content order and implementation notes |
| --- | --- |
| Home · What does FitTrack offer? | Header → hero with two destination links → gym introduction → featured facilities → training services → trainer highlights → membership preview → footer. Keep service descriptions and trainer roles in text even when photos are available. |
| About Us · What guides the club? | Identify the club, present its background alongside a supporting image or placeholder, then mission, vision, values and training philosophy. Keep the page title “About Us” and the navigation label “About”. |
| Facilities · What can I train with? | Introduce the spaces, then group equipment by strength machines, free weights, cardio and functional training. For example, an illustrative free-weights entry may describe dumbbells used for resistance exercises. Follow with a captioned gallery. |
| Membership · Which option fits my needs? | Place the editable sample-data notice before the cards. Show name, duration, price basis and benefits in a common order. Use a comparison table with row and column headers or a stacked comparison with repeated attribute labels. End with a membership enquiry link. |
| Contact · How can I visit or get in touch? | Group address, directions and opening hours first. Follow with email, telephone and social channels. For missing values use text such as “Opening hours pending confirmation”. Link only confirmed destinations. |

### 10. Information architecture

Home (`index.html`) is the entry point. Its four peer destinations are About (`pages/about.html`), Facilities (`pages/facilities.html`), Membership (`pages/membership.html`) and Contact (`pages/contact.html`). The primary navigation exposes all five destinations from every page.

From Home, link into `pages/`. From a nested page, use sibling filenames for peer destinations and `../index.html` for Home. Nested pages reach shared styles and images through `../css/` and `../assets/`. Keep the five links visible in a wrapping or stacked list on narrow screens. Home section links support discovery and Membership links directly to Contact.

### 11. UI/UX requirements

| Element | Design rule |
| --- | --- |
| Identity and palette | Use a FitTrack Fitness Club wordmark. Use charcoal (#202420) for text and dark surfaces, white (#FFFFFF) for light surfaces and reversed text, and lime (#C5F24A) for emphasis and primary action fills. Pair lime fills with charcoal text. Test every foreground/background combination in context. |
| Typography | Use one locally available sans-serif stack throughout. Set body copy at 1rem or larger with line height of at least 1.5. Make h1 visually dominant, h2 section labels and h3 card headings. Use short verb-led CTA labels and legible mixed-case navigation. |
| Layout | Center content within a maximum width of 72rem. Use at least 1rem side padding on narrow screens, a shared spacing scale based on 0.5rem, and at least 2rem between major sections. Keep prose near 65 characters per line on wide screens. |
| Grids and cards | Align card headings and content edges. Increase columns only when labels, benefits and prices fit. Keep one main topic per section and use lists for benefits. Avoid fixed text heights. |
| Interactions | Underline or otherwise visibly distinguish interactive text on hover. Give keyboard focus a contrasting outline of at least 2 CSS pixels. Give pressed CTAs a visible border or fill change. Mark the current page using shape or underline plus programmatic state. |
| Cards and gallery | Apply link feedback to actual links inside cards. Display static cards and captioned gallery figures without clickable cues. Keep captions visible on touch and keyboard devices. Respect reduced motion if transitions are used. |

### 12. Technical requirements

Deliver standalone semantic HTML5 documents and CSS3 stylesheets. Use a locally packaged Bootstrap 5 CSS distribution for its responsive grid and selected spacing or display utilities. Record the exact release and retain its license notice. Load Bootstrap first, custom base rules second and responsive overrides last. A local copy permits offline review and does not require package installation.

The browser reads the files directly. Static content is sufficient because the visitor reads editorial information and follows links. Shared styles centralize presentation. Keep the small repeated header and footer synchronized manually across the five documents.

Exclude JavaScript files, script tags, inline event handlers, script-based URLs or interactions, jQuery, React, Vue, Angular, Svelte, Next.js, Tailwind CSS, other CSS frameworks, Bootstrap JavaScript, JavaScript component libraries, build tools and framework scaffolding. Use ordinary links, CSS grid or flex layouts and visible navigation. No script-dependent hamburger, carousel, modal or embedded widget is needed.

### 13. Content and asset requirements

| Material | Editorial and asset handling |
| --- | --- |
| Gym and equipment photos | Use relevant, rights-cleared images. Use a consistent 16:9 hero crop and 4:3 facility or gallery crops. Inspect the subject at narrow widths. Avoid stretching and visible pixelation. Captions identify the activity or space. |
| Trainer profiles | Use authorized photographs or clearly labeled illustrative portraits, consistently cropped at 1:1. Give the role and focus in adjacent text. Do not attribute invented credentials or imply a stock model works at the club. |
| Wordmark and icons | A text wordmark satisfies the logo requirement. Store approved graphic icons in assets/icons. Keep essential labels in text. Hide redundant decorative icons from assistive technology. |
| File handling | Store all photographs and other content images under assets/images. Use lowercase descriptive kebab-case names, for example free-weights-area.webp. Optimize at the intended display size and preserve aspect ratio. Document source, license or permission and any attribution in README. |
| Alternatives and gaps | Describe meaningful visual information concisely. Use empty alt text when adjacent text fully conveys a decorative image’s purpose. If no usable file exists, show a styled, labeled placeholder or text wordmark and record the outstanding asset. |
| Membership content | Label package details “Sample membership packages” before the comparison and beside the Home teaser. Maintain a canonical list on Membership and check repeated details after every edit. |
| Business and contact data | Label illustrative background, values, services and facilities where presented. Require supplied or approved details before publishing factual claims or activating contact links. Record verification source and date in README. |

### 14. Project structure

```text
gym-website/
├── index.html
├── pages/
│   ├── about.html
│   ├── facilities.html
│   ├── membership.html
│   └── contact.html
├── assets/
│   ├── images/
│   └── icons/
├── css/
│   ├── bootstrap.min.css
│   ├── style.css
│   └── responsive.css
└── README.md
```

The root is the portable submission folder. The sole addition to the supplied tree is the Bootstrap distribution inside the existing CSS directory, enabling offline use. The five HTML files own the page content specified in §9. The pages directory groups the four secondary destinations. Assets groups site media, with separate directories for photographs/content images and graphic icons. CSS groups the unmodified vendor sheet, the shared custom palette, typography, components and interaction states in style.css, and viewport-specific layout overrides in responsive.css. README documents purpose, local launch, page map, stack and version, editing instructions, sample data, asset provenance, outstanding placeholders, feature examples and test evidence.

### 15. Acceptance criteria

The evaluator checks each item against the same identified submission. All boxes start open.

- [ ] The package contains exactly five HTML pages, each with its required content and shared elements (TC-01–06).
- [ ] Every navigation route, CTA, footer link and available contact target resolves correctly. Local paths work from both directory levels (TC-01, TC-02, TC-05, TC-06, TC-11).
- [ ] The layout passes the viewport sweep and visual review, including navigation, gallery and comparison at 320 CSS pixels (TC-07, TC-09).
- [ ] All supplied images load, missing media uses labeled placeholders, and sample claims are visibly identified (TC-03, TC-04, TC-12).
- [ ] Semantic HTML validates and keyboard, contrast, zoom and motion checks pass (TC-08, TC-13).
- [ ] Shared and responsive CSS have distinct responsibilities. At least five meaningful features are evidenced, for example semantic landmarks, responsive grid, captioned figures, visible keyboard focus and a current-page indicator (TC-09, TC-10, TC-13).
- [ ] The delivered files contain no JavaScript, backend, database or excluded transaction or account functionality (TC-10).
- [ ] The extracted project opens locally and passes offline checks in the specified browsers (TC-11).
- [ ] Asset budgets and dependency checks pass (TC-12).
- [ ] README covers every topic in §14, test evidence is recorded, and the evaluator has reviewed all matrix entries (TC-10, TC-13).

### 16. Requirements traceability matrix

References identify planned locations. Each test ID refers to the procedure in §17. Pending means the requirement awaits implementation evidence and evaluator acceptance.

| Requirement ID | Requirement description | Page/component | Planned implementation reference | Verification | Acceptance |
| --- | --- | --- | --- | --- | --- |
| FR-NAV-001 | Site navigation | All pages | header nav | TC-01 | Pending |
| FR-NAV-002 | Shared footer | All pages | footer | TC-01 | Pending |
| FR-HOME-001 | Introduction and next steps | Home | index.html · hero | TC-02 | Pending |
| FR-HOME-002 | Club and facilities overview | Home | index.html · introduction and facilities | TC-02 | Pending |
| FR-HOME-003 | Training and trainers | Home | index.html · services and trainers | TC-02 | Pending |
| FR-HOME-004 | Membership preview | Home | index.html · membership preview | TC-02 | Pending |
| FR-ABOUT-001 | Club identity and background | About | pages/about.html · introduction | TC-03 | Pending |
| FR-ABOUT-002 | Purpose and approach | About | pages/about.html · purpose and philosophy | TC-03 | Pending |
| FR-FAC-001 | Equipment and spaces | Facilities | pages/facilities.html · facility sections | TC-04 | Pending |
| FR-FAC-002 | Static gallery | Facilities | pages/facilities.html · gallery | TC-04 | Pending |
| FR-MEMBER-001 | Package cards | Membership | pages/membership.html · packages | TC-05 | Pending |
| FR-MEMBER-002 | Compare and enquire | Membership | pages/membership.html · comparison | TC-05 | Pending |
| FR-CONTACT-001 | Visit information | Contact | pages/contact.html · visiting | TC-06 | Pending |
| FR-CONTACT-002 | Direct contact actions | Contact | pages/contact.html · contact channels | TC-06 | Pending |
| NFR-RESP-001 | Responsive layout | All pages | css/responsive.css | TC-07 | Pending |
| NFR-USE-001 | Predictable navigation | All pages | head, header and main | TC-01 | Pending |
| NFR-ACC-001 | Accessible structure and imagery | All pages | HTML landmarks and images | TC-08 | Pending |
| NFR-ACC-002 | Keyboard and motion | All pages | shared HTML and css/style.css | TC-08 | Pending |
| NFR-ACC-003 | Contrast and enlargement | All pages | css/style.css and responsive.css | TC-08 | Pending |
| NFR-DES-001 | Shared visual design | All pages | shared stylesheets | TC-09 | Pending |
| NFR-MAINT-001 | File responsibilities | Project | project tree and README.md | TC-10 | Pending |
| NFR-COMP-001 | Local and browser compatibility | All pages | HTML and packaged assets | TC-11 | Pending |
| NFR-TECH-001 | Static technology boundary | Project | HTML, CSS and file inventory | TC-10 | Pending |
| NFR-PERF-001 | Asset delivery | All pages | assets and stylesheet references | TC-12 | Pending |
| NFR-CONTENT-001 | Content and asset integrity | All pages | assets, page copy and README.md | TC-12 | Pending |
| NFR-QA-001 | Release evidence | Project | README.md and acceptance record | TC-13 | Pending |

### 17. Testing strategy

Test an extracted copy of the candidate website, starting at the local file entry point. Run content and link checks first, then layout, accessibility, asset, validation and compatibility checks. For every run record the candidate version, date, tester, browser version, viewport and observed result. Attach screenshots for visual defects, validation output for markup defects and source/target paths for broken links. Retest affected pages and shared components after each correction. A blocked test remains open with its reason. The evaluator reviews the full checklist and matrix before recording acceptance.

Requirement prefixes below are given in full to support direct lookup.

| Test ID | Objective | Requirement IDs | Preconditions | Steps | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Navigation and usability | FR-NAV-001, FR-NAV-002, NFR-USE-001 | Clean local copy, each page available | Open each page directly. Inspect title, h1, current marker and link order. Activate all 25 primary links and five footer links, including from nested files. | Every link resolves to its intended file. Titles, headings and current indicators identify the destination. | — | Not run |
| TC-02 | Home discovery | FR-HOME-001, FR-HOME-002, FR-HOME-003, FR-HOME-004 | Home open, destination pages available | Read hero and subsequent sections in order. Follow each CTA, About, Facilities and package link. Compare the teaser with Membership. | Both hero actions work. Introduction, facilities, services, trainers, sample notices and package teaser satisfy their individual criteria. | — | Not run |
| TC-03 | About editorial review | FR-ABOUT-001, FR-ABOUT-002 | About open, approved copy or sample designation available | Locate the identity, background, mission, vision, values and philosophy. Inspect image treatment and check factual claims against supplied evidence. | All topics and supporting visual are present. Illustrative copy is labeled and factual claims are supported. | — | Not run |
| TC-04 | Facilities inventory and gallery | FR-FAC-001, FR-FAC-002 | Facilities open, scripting disabled | Read each equipment category and caption. Resize from desktop to mobile and browse without hover. | Four required areas explain equipment use. Any additional amenity is identified. Captioned figures remain visible in order. | — | Not run |
| TC-05 | Package comparison | FR-MEMBER-001, FR-MEMBER-002 | Membership and Home open | Read every card. Compare the same attributes for each plan, including term and price basis. Follow the enquiry link and inspect action labels. | Sample terms agree across views. Each package is distinguishable and comparable. Enquiry leads to Contact. | — | Not run |
| TC-06 | Contact data states | FR-CONTACT-001, FR-CONTACT-002 | Contact open, plus a disposable test copy and controlled test fixtures | Inspect the missing-data version. In the test copy insert approved test fixtures for each channel, inspect href values and activate with configured handlers. Check address, directions and hours in both states. | Missing fields are plainly identified and inert. Populated actions target the supplied destinations. A configured handler receives the intended address or number without sending a message or placing a call. | — | Not run |
| TC-07 | Viewport sweep | NFR-RESP-001 | All pages available in browser responsive mode | At each width in RESP-001 inspect nav, headings, cards, figures, comparison and footer. Check for page overflow, clipped text and obscured controls. | All content fits and retains reading order. Links stay visible and usable on touch-sized layouts. | — | Not run |
| TC-08 | Accessible reading and operation | NFR-ACC-001, NFR-ACC-002, NFR-ACC-003 | Keyboard, accessibility tree, contrast checker and browser motion preference available | Check landmarks, headings and image alternatives. Use skip link, Tab, Shift+Tab and Enter. Inspect focus, measure foreground/background pairs in all states, zoom to 200% and enable reduced motion. | Structure and alternatives convey the content. Focus is visible and logical, links operate, measured contrast meets thresholds and enlargement preserves access. | — | Not run |
| TC-09 | Visual consistency | NFR-DES-001 | Five pages open at the same viewport | Compare headers, text, cards, spacing and image crops. Inspect default, hover, focus, pressed and current-link states. | The shared rules in §11 apply consistently. No purely decorative element appears interactive. | — | Not run |
| TC-10 | Architecture and scope audit | NFR-MAINT-001, NFR-TECH-001 | Unpacked project and README available | Inspect tree, dependency version, stylesheet order, shared classes, markup and all interaction targets. Search for script tags, inline event attributes, javascript URLs, remote embeds and prohibited dependencies. Review advertised flows. | Files have the assigned responsibilities. Only permitted technologies and behaviors appear. README explains edits and reproducible local use. | — | Not run |
| TC-11 | Cross-browser offline operation | NFR-COMP-001 | Extracted clean copy, named browsers installed, network offline, cache bypassed and JavaScript disabled | In each browser open index.html via the file system. Visit every page, return Home and inspect images, CSS, grid and links. Record browser version and viewport. | Core presentation and local navigation work in all three browsers. External contact services are evaluated separately. | — | Not run |
| TC-12 | Assets, content and weight | NFR-PERF-001, NFR-CONTENT-001 | Project files, asset inventory and browser request inspector available | Resolve local references with case-sensitive spelling. Inspect dimensions, compression, lazy loading and attribution. Sum distinct referenced image and CSS bytes per page. Check missing-data displays with network requests recorded. | No broken assets or remote rendering dependencies. File sizes meet budgets. Each sample, placeholder and approved asset is identifiable. | — | Not run |
| TC-13 | Final acceptance | NFR-QA-001 | Candidate package, HTML validator and completed review records available | Validate each document by file upload or local validator. Record errors and warning dispositions. Inspect five feature examples, checklist and matrix, then retest any fixes. | Zero HTML errors. Evidence identifies the release reviewed, each feature and every passed mandatory check. Sign-off is withheld for unresolved failures. | — | Not run |

### 18. Risks and constraints

**Assumptions.** The audience and visitor tasks are planning assumptions. The evaluator can extract a folder and use a modern browser. Clearly labeled sample content is acceptable under the supplied brief.

**Constraints.** The five-page limit, prescribed stack, offline local navigation and academic focus govern implementation. Updating content requires editing and redistributing files. Direct contact requires a configured external handler or service.

**Dependencies.** The developer needs a distributable Bootstrap 5 stylesheet with its license, suitable local test browsers, an HTML validator and a contrast checker. Real business details, photographs and usage rights depend on the content provider. Missing inputs use the treatments in §13.

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Missing or unlicensed photos | Empty sections or misleading imagery | Use labeled placeholders, log outstanding assets and replace only after permission is established. |
| Unverified gym details | Visitors may rely on incorrect contact information or prices | Label samples at the point of use and keep unverified contact actions inert. |
| Limited development time | Shared components or QA may be rushed | Complete the five-page reading and navigation flows before optional media. Reserve a review pass. |
| Script-dependent design selected | Menu or gallery becomes inaccessible | Build visible wrapping navigation and a static captioned grid first. Test with scripting disabled. |
| Static copy diverges | Package terms differ across pages | Keep the full comparison on Membership and cross-check Home after each content change. |
| Responsive defects | Text or actions become clipped | Test long labels, zoom and every target width before finalizing spacing. |
| Broken local paths | Nested pages lose styles, links or images | Test both folder levels in a clean extracted copy and check filename case. |
| Inconsistent styling | Visitors encounter different controls or hierarchy | Share component classes and compare pages side by side after shared edits. |

### 19. Implementation guidelines

| Step | Activity | Exit evidence |
| --- | --- | --- |
| 1 | Confirm scope and exclusions with the evaluator. | Agreed page list and limits. |
| 2 | Review requirement IDs, priorities and missing business data. | Reviewed baseline and list of placeholders. |
| 3 | Establish the information architecture. | Five destinations and relative routes mapped. |
| 4 | Define the visual design. | Approved palette, typography, spacing and component states. |
| 5 | Prepare the project structure. | Files and local Bootstrap CSS in their assigned locations. |
| 6 | Implement shared navigation and footer. | Both root and nested versions work locally. |
| 7 | Implement all five page specifications. | Required sections, comparison and contact states available. |
| 8 | Implement responsive CSS. | Navigation and content reflow at target widths. |
| 9 | Add and validate media and content. | Local references, sample labels and asset records checked. |
| 10 | Run functional and visual testing. | Test cases executed, defects recorded and corrections retested. |
| 11 | Complete documentation. | README, feature examples, test record and traceability updated. |
| 12 | Conduct final acceptance review. | Evaluator records decision, date, candidate version and outstanding items. |

For a proposed scope change, record the affected requirement IDs, pages, acceptance criteria and tests. Obtain the evaluator’s decision before treating the change as part of the baseline.

### 20. Project deliverables

| Deliverable | Intended handoff |
| --- | --- |
| This Markdown PRD | Requirements baseline, implementation references, blank test records and acceptance checklist for review. |
| Portable website folder | Development-stage submission containing the five pages, shared styles, local dependency and approved assets or labeled placeholders. |
| Project README | Instructions for opening, maintaining and assessing the submitted website. |
| QA and acceptance record | Completed matrix and test results tied to the submitted version, defect dispositions, validator output and evaluator decision. These may be recorded in the submission README and a reviewed copy of this PRD. |
