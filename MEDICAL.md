# [Brand] — Medical Content & Compliance Playbook

**Owner:** Medical Content Director (MBBS + public health)
**Reviewers:** Medical Advisory Board (BAMS / BUMS / MD)
**Version:** v1.0 · 27 Apr 2026
**Pairs with:** `PRD.md §5`, `BRAND.md §5`

> This playbook governs every word we publish about health on the site, in email, on WhatsApp, on social, and in performance creative. The intersection of D&C Act 1940, Magic Remedies Act 1954, AYUSH advertising rules, ASCI Code, NMC Telemedicine Practice Guidelines 2020, and DPDP Act 2023 is unforgiving. Read carefully. When unsure, ask the medical reviewer; when still unsure, do not publish.

---

## 1. Medical Content Governance

### 1.1 Roles & RACI

| Role | Held by | Responsibility |
|---|---|---|
| **Writer** | In-house or contracted; non-clinical OK | Drafts in plain language, follows brief, lists citations |
| **Medical Reviewer** | MD (allopathic) for clinical/cardiometabolic topics; BAMS for Ayurvedic SKUs; **BUMS** specifically for Unani SKUs | Verifies clinical accuracy, dosing, contraindications, claims |
| **Compliance Reviewer** | Internal counsel + DPO (or retained legal advisor) | Checks Magic Remedies Act, ASCI, AYUSH advertising rules, DPDP language |
| **Content Director** | This role | Final publish gate; archives review evidence |
| **Doctor of Record (DoR)** | Named on every clinical article — visible to user | Personally accountable; bylines carry NMC reg number |

### 1.2 Workflow

```
DRAFT (writer)
      │
      ▼
MEDICAL REVIEW (clinical reviewer + Doctor of Record)
      ├── Reject + comment   →   back to DRAFT
      └── Accept             →
                  ▼
COMPLIANCE REVIEW (legal/DPO)
      ├── Reject + comment   →   back to DRAFT or MEDICAL REVIEW
      └── Accept             →
                  ▼
PUBLISH (Content Director)
      │
      ▼
SCHEDULE NEXT REVIEW (12 months) — calendar entry auto-created
```

Every step writes to the article's `review_log` (kept in the CMS or as MDX frontmatter). Nothing publishes without an approved record at each stage.

### 1.3 Reviewer credentials — non-negotiable

| Topic class | Reviewer must hold |
|---|---|
| Ayurvedic SKU claims (Sthir, Tej, Pravah) | BAMS + active practice |
| Unani SKU claims (when added) | **BUMS** + active practice |
| Cardiovascular / metabolic / endocrine content | MD or DM (Cardiology / Endocrinology / Internal Medicine) |
| Mental health / psychogenic content | MD Psychiatry or DNB equivalent |
| Pharmacokinetics / drug interactions | Clinical pharmacologist consult — at least once per ingredient |
| Pregnancy / women's health (Phase 3) | MD OBGYN |

NMC registration verified at onboarding and annually thereafter via NMC's online registry. A lapsed registration suspends review privileges immediately.

### 1.4 Citation standards

Every claim of fact gets a citation. We use the lowest-available number of high-quality citations rather than padding with weak ones.

**Allowed sources, in order of preference**

1. Cochrane reviews / meta-analyses (PubMed-indexed)
2. Randomised controlled trials (PubMed-indexed)
3. Indian Council of Medical Research (ICMR) consensus
4. AYUSH Research Portal / CCRAS (Central Council for Research in Ayurvedic Sciences) studies
5. Peer-reviewed Indian journals (e.g., *Journal of Ayurveda and Integrative Medicine*, AYU)
6. Specialty-society guidelines (Cardiological Society of India, Endocrine Society of India)
7. WHO technical documents
8. Government schedules — DCGI, AYUSH Pharmacopoeia of India

**Disallowed**

- Wikipedia, blog posts, supplement-brand white papers, reverse-published "studies" sponsored by manufacturers, YouTube doctor channels, anything behind a paywall we cannot access (so we cannot claim to have verified it).

**Format**

In-text superscript numbers; a numbered reference list at the article foot:

> Inline: *…ashwagandha at 600 mg/day showed a 28% reduction in cortisol over 8 weeks.¹*
>
> Reference: 1. Lopresti AL, Smith SJ, et al. *Med Clin Pharm.* 2019;98(37):e17186. doi:10.1097/MD.0000000000017186.

**Numbers**

Pick a single primary source per claim; do not copy the trial size from a secondary review without verifying. Round to two significant figures unless the cited source is a precise count.

### 1.5 Update cadence

- **Re-review every 12 months** (calendar-triggered).
- **Earlier re-review triggers:**
  - New regulatory guidance (AYUSH advisory, NMC update, ASCI amendment)
  - New trial data that materially changes our position
  - Reader complaint or safety concern
  - SKU change (formulation, dose, supplier) that affects an ingredient article
- **Retire** rather than update if the position is no longer defensible. Add a 301 to the most-related current article.

### 1.6 Plain-language standards

- Reading level: target Grade 9 (Hemingway "Easy"). Hindi text targets *informal, conversational* register, not Sanskritised.
- Define every clinical term on first use; provide a Hindi gloss in brackets where it helps.
- No euphemism. We use *erection*, *ejaculation*, *libido*, *testosterone*. We do **not** use *manhood*, *vigour*, *secret pleasure*. (See `BRAND.md §2.3`.)

---

## 2. Disclaimers Library

> Insert verbatim. Do not paraphrase per page; consistency is part of legal posture. Footers render the relevant disclaimer based on page type (PDP, quiz, consult, learn article).

### 2.1 Generic site-wide medical disclaimer (footer of every page)

> The information on this site is provided for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the guidance of a qualified medical practitioner regarding your specific health concerns. Do not disregard professional medical advice, or delay in seeking it, because of something you have read on this site.

### 2.2 Product-specific disclaimer (every PDP)

> [Sthir/Tej/Pravah] is an Ayurvedic proprietary medicine manufactured under AYUSH license XX/XX/XXXX. It is not intended to diagnose, treat, cure, or prevent any disease. Suitability, dosing, and duration may vary by individual. Consult a qualified medical practitioner before starting any supplement, especially if you have an existing medical condition or are on prescription medication. Reported individual experience does not guarantee similar results.

#### PE-specific addendum

> Premature ejaculation has biological, psychological, and relational components. A supplement can be one part of a broader plan that may also include behavioural techniques and lifestyle changes. If symptoms persist or worsen, stop use and consult a doctor.

#### ED / erection-quality addendum

> Erection difficulties can be a symptom of underlying cardiovascular, metabolic, neurological, or hormonal conditions. We strongly recommend a medical screening — including blood pressure, blood glucose, and lipid profile — before starting any supplement. If you experience chest pain, shortness of breath, or sudden visual changes, stop use immediately and seek emergency care.

#### Testosterone-support addendum

> This product is not a hormone replacement therapy and does not contain testosterone or testosterone analogues. Persistently low energy, libido, or recovery may indicate clinically low testosterone or other endocrine conditions and warrants evaluation by a qualified medical practitioner — typically including a morning serum testosterone test.

### 2.3 Quiz disclaimer (visible on quiz landing + result page)

> This assessment is an educational tool designed to help you describe your symptoms and decide whether to talk to a doctor. **It is not a diagnostic test.** It does not replace a clinical evaluation. Your responses are stored according to our [Privacy Notice] and DPDP Act compliance, and are visible only to you and (if you choose) the doctor you consult. If your responses indicate the need for medical attention, the next step is a free consultation — not a purchase.

### 2.4 Consultation disclaimer (telemed consent screen)

> By proceeding, you consent to a remote medical consultation under the Telemedicine Practice Guidelines, 2020 issued by the Board of Governors / National Medical Commission. The doctor is a Registered Medical Practitioner whose registration number is displayed on their profile. The doctor may decline to issue a prescription and may refer you for in-person evaluation if your condition warrants it. Calls may be recorded for clinical record-keeping; you can request the recording or its deletion at any time. Your data is processed under the Digital Personal Data Protection Act, 2023 and our [Privacy Notice].

### 2.5 Results-may-vary statement (anywhere a testimonial appears)

> Individual experience varies. Customer comments are shared with the customer's consent and reflect their personal experience; they are not representative of typical outcomes and are not a guarantee that you will see similar results.

### 2.6 Pregnancy / medication-interaction warning (every PDP, ingredient page, FAQs)

> Do not use this product if you are pregnant, planning pregnancy, or breastfeeding. Do not use without medical supervision if you are taking nitrates, blood-thinners (e.g., warfarin, apixaban), antidepressants (SSRIs, SNRIs, MAOIs), benzodiazepines, antidiabetic medications, antihypertensives, immunosuppressants, anticonvulsants, thyroid medication, or any prescription medicine for a chronic condition. If you are unsure whether your medication is on this list, talk to a doctor before starting.

### 2.7 Emergency / red-flag notice (header of any page discussing symptoms)

> If you experience chest pain on exertion, sudden severe headache, painful erection lasting longer than 4 hours (priapism), sudden vision loss, or any symptom that feels like a medical emergency, do not use this site — call your local emergency number or proceed to the nearest emergency department immediately.

---

## 3. Content Pillars & Topic Map

### 3.1 Pillars

| # | Pillar | Goal | Reviewer class |
|---|---|---|---|
| 1 | Understanding common conditions | Frame conditions accurately; reduce shame; route to doctor | MD + BAMS for any product mention |
| 2 | Lifestyle & sexual wellness | Sleep, stress, exercise, diet, alcohol, smoking | MD; BAMS optional |
| 3 | Ayurveda / Unani science explained | Translate traditional concepts into modern frame; cite trials | BAMS / BUMS; clinical pharmacologist for actives |
| 4 | Relationship & mental health | Communication, performance anxiety, partner involvement | MD Psychiatry; clinical psychologist |
| 5 | Myth-busting | Counter quack remedies, dhat-syndrome panics, social-media nonsense | MD + BAMS (specific to claim being debunked) |

### 3.2 Topic map — first 50 (launch year)

> Search intent codes: **I** = informational, **C** = commercial-investigation, **N** = navigational, **L** = local. WC = target word count. MR = medical reviewer required.

#### Pillar 1 — Understanding common conditions

| # | Topic | Target keyword | Intent | WC | MR | Internal links |
|---|---|---|---|---|---|---|
| 1 | Premature ejaculation: causes, treatment & when to see a doctor | premature ejaculation causes | I | 1700 | Y | /men/premature-ejaculation, /quiz, /consult |
| 2 | Erectile dysfunction in Indian men: what's actually going on | erectile dysfunction india | I | 1500 | Y | /men/erectile-dysfunction, /learn/diabetes-and-erections |
| 3 | Low libido in men: not just a 'mood' issue | low libido men | I | 1400 | Y | /men/low-stamina, /learn/sleep-and-libido |
| 4 | Understanding testosterone: signs of low T in Indian men | low testosterone signs men | I | 1700 | Y | /men/testosterone, /learn/blood-tests-for-men |
| 5 | Nightfall (swapnadosh): what it actually is | nightfall meaning | I | 1100 | Y | /quiz, /learn/nightfall-myths |
| 6 | Painful ejaculation: when it's a red flag | painful ejaculation causes | I | 1100 | Y | /consult |
| 7 | Penile size anxiety: data, distortion, and what helps | average penis size india | I | 1300 | Y | /learn/porn-and-expectations |
| 8 | Performance anxiety: psychology + physiology | performance anxiety men | I | 1400 | Y | /men/premature-ejaculation, /consult |
| 9 | Erections + diabetes: the link nobody mentioned | diabetes and erections | I | 1400 | Y | /men/erectile-dysfunction, /consult |
| 10 | Hypertension and sexual health | bp medication libido | I | 1200 | Y | /consult |

#### Pillar 2 — Lifestyle & sexual wellness

| # | Topic | Target keyword | Intent | WC | MR | Internal links |
|---|---|---|---|---|---|---|
| 11 | Sleep, testosterone and stamina: what 7 hours actually does | sleep and testosterone | I | 1300 | Y | /learn/morning-routine-india |
| 12 | Alcohol and erections: the dose-response curve | alcohol and erection | I | 1100 | Y | /men/erectile-dysfunction |
| 13 | Smoking and ED: the math | smoking erectile dysfunction | I | 1000 | Y | /men/erectile-dysfunction |
| 14 | Strength training for hormonal health | weight training testosterone | I | 1300 | Y | /men/testosterone |
| 15 | Cardio, HIIT or weights: which moves the needle? | exercise libido | I | 1200 | Y | /learn/strength-training-for-hormonal-health |
| 16 | Indian diet for men's hormonal health | indian diet testosterone | I | 1500 | Y | /learn/protein-for-indian-men |
| 17 | Protein for Indian men: do you actually get enough? | protein indian men | I | 1300 | Y | /learn/indian-diet-mens-hormonal-health |
| 18 | Kegels and pelvic floor for men: a 5-minute daily plan | kegel exercises men | I | 1100 | Y | /men/premature-ejaculation |
| 19 | Stress, cortisol and sex drive | stress and libido | I | 1200 | Y | /learn/sleep-and-testosterone |
| 20 | The morning routine that actually moves the dial | morning routine india | I | 1100 | N | /learn/sleep-and-testosterone |

#### Pillar 3 — Ayurveda / Unani science explained

| # | Topic | Target keyword | Intent | WC | MR | Internal links |
|---|---|---|---|---|---|---|
| 21 | Ashwagandha: what the evidence actually shows | ashwagandha benefits | I | 1500 | Y | /men/testosterone, /men/premature-ejaculation |
| 22 | Shilajit: from folk remedy to standardised supplement | shilajit benefits men | I | 1300 | Y | /men/testosterone |
| 23 | Safed Musli: the data trail | safed musli benefits | I | 1100 | Y | /men/testosterone |
| 24 | Kaunch beej (Mucuna pruriens) explained | kaunch beej | I | 1100 | Y | /learn/ashwagandha-benefits |
| 25 | Gokshura (Tribulus terrestris): claims vs evidence | gokshura benefits | I | 1100 | Y | /men/erectile-dysfunction |
| 26 | What "AYUSH-licensed" actually means | ayush license meaning | I | 1000 | Y | /about/sourcing |
| 27 | How a Certificate of Analysis works | certificate of analysis ayurveda | I | 1000 | N | /about/sourcing |
| 28 | Heavy metals in Ayurveda: the legitimate concern, addressed | heavy metals ayurveda | I | 1300 | Y | /about/sourcing |
| 29 | Ayurveda vs allopathy: a useful frame, not a war | ayurveda vs allopathy | I | 1300 | Y | /consult |
| 30 | Unani medicine for men's health: what it offers | unani medicine men | I | 1200 | Y (BUMS) | /men |

#### Pillar 4 — Relationship & mental health

| # | Topic | Target keyword | Intent | WC | MR | Internal links |
|---|---|---|---|---|---|---|
| 31 | Talking to your partner about PE / ED — what helps | how to talk to partner about ed | I | 1200 | Y | /men/premature-ejaculation |
| 32 | Therapy and couples counselling for sexual concerns | sex therapy india | I | 1300 | Y | /consult |
| 33 | Porn, expectations, and reality | porn and expectations | I | 1200 | Y | /learn/penile-size-anxiety |
| 34 | When PE / ED is psychogenic vs organic — a practical guide | psychogenic vs organic ed | I | 1400 | Y | /quiz |
| 35 | Anxiety and depression in Indian men: how to start | mental health men india | I | 1400 | Y | /consult |

#### Pillar 5 — Myth-busting

| # | Topic | Target keyword | Intent | WC | MR | Internal links |
|---|---|---|---|---|---|---|
| 36 | The dhat syndrome explained — and unmade | dhat syndrome | I | 1200 | Y | /learn/nightfall-meaning |
| 37 | "Hakim" classified ads: what they really sell | hakim treatment | I | 1100 | Y | /men |
| 38 | Why "guaranteed cure for impotence" is a legal red flag | magic remedies act | I | 1200 | Y | /consult |
| 39 | Penis enlargement: data, methods, and why we don't sell it | penis enlargement | I | 1500 | Y | /learn/penile-size-anxiety |
| 40 | Does masturbation cause weakness? (No.) | masturbation weakness | I | 1100 | Y | /learn/dhat-syndrome |
| 41 | Why "ayurvedic Viagra" is misleading marketing | ayurvedic viagra | I | 1100 | Y | /men/erectile-dysfunction |
| 42 | "100 percent natural" — what it doesn't mean | natural supplement marketing | I | 1100 | Y | /about/sourcing |
| 43 | Telegram channels and miracle pill scams | telegram supplement scam | I | 1100 | Y | /men |
| 44 | Sildenafil from a friend's strip — five ways this goes wrong | sildenafil over the counter | I | 1300 | Y | /consult |
| 45 | Counterfeit Ayurveda: how to spot it | counterfeit ayurveda | I | 1100 | Y | /about/sourcing |

#### Pillar 1/2 — Crossover (continuing to 50)

| # | Topic | Target keyword | Intent | WC | MR | Internal links |
|---|---|---|---|---|---|---|
| 46 | Morning erections: what they mean, what missing them means | morning erections | I | 1100 | Y | /men/erectile-dysfunction, /quiz |
| 47 | Blood tests every Indian man over 30 should get | blood tests for men | I | 1400 | Y | /consult |
| 48 | Visceral fat and testosterone: the loop | visceral fat testosterone | I | 1300 | Y | /men/testosterone |
| 49 | Vitamin D, zinc, magnesium — what the evidence says | vitamin d testosterone | I | 1500 | Y | /men/testosterone |
| 50 | Couples and pregnancy planning: men's role | male fertility india | I | 1300 | Y | /consult |

> **SEO posture:** category and product slugs use the *condition name* for search intent (e.g., `/men/premature-ejaculation/`). Product slugs use the *renamed SKU* for discretion (`/men/premature-ejaculation/sthir/`). Article URLs sit under `/learn/[slug]/`. Cluster linking goes from each pillar's hub article down to its supporting articles.

---

## 4. Sample Articles

Two reference articles are published as MDX in the repo:

- [`web/content/learn/premature-ejaculation-causes-treatment.mdx`](web/content/learn/premature-ejaculation-causes-treatment.mdx) — Pillar 1 hub article
- [`web/content/learn/understanding-testosterone-low-t-indian-men.mdx`](web/content/learn/understanding-testosterone-low-t-indian-men.mdx) — Pillar 1 hub article

Both follow the article structure mandated for clinical content:

1. **TL;DR** (≤120 words, 5 bullets max)
2. **Body** with H2/H3 sections, plain language, citations inline
3. **What helps** — evidence-graded options (lifestyle → behavioural → supplements → medical)
4. **When to see a doctor** — explicit red-flag list
5. **FAQs** — 5-8 entries, anticipating the most-googled questions
6. **About this article** — author, medical reviewer with NMC reg #, last reviewed date
7. **References** — numbered list, PubMed-linked
8. **Related products** — single subtle link to the closest SKU; no banner ad

---

## 5. Product Claim Audit Framework

> Every paid creative, PDP claim, email subject, push-notification copy, blog headline, and influencer brief is run through this framework before publishing.

### 5.1 What we CAN say (Ayurvedic / Unani — outcome-framed, not therapeutic)

| ✅ Allowed register | Why it's allowed |
|---|---|
| *"Supports healthy stamina"* | Wellness-support frame, no disease claim |
| *"Helps maintain steady energy"* | Functional, not therapeutic |
| *"Traditionally used in Ayurveda for vitality"* | Traditional-use claim, AYUSH-licensable, supported by AYUSH Pharmacopoeia |
| *"Promotes circulatory health"* | Functional support, not "cures circulatory disease" |
| *"Daily Ayurvedic support for steadier control"* | Outcome-named, supportive, qualified |
| *"Pairs with lifestyle changes for compounding effect"* | Frames product honestly as part of a plan |
| *"Most users in our internal data report subtle changes around week 3-4"* | Internal data, qualified, time-bounded |
| *"AYUSH-licensed Ayurvedic Proprietary Medicine"* | Regulatory fact |
| *"Independently lab-tested for heavy metals and microbial limits"* | Verifiable |

### 5.2 What we CANNOT say (Magic Remedies Act 1954, Schedule + DCGI rules)

The Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 — and its Rules — **prohibit advertising any product as a treatment for, cure of, mitigation of, or preventive against** the conditions listed in the Schedule. The Schedule explicitly includes (relevant to us):

- **Sexual impotence**
- **Premature ejaculation**
- **Spermatorrhoea** (covers nightfall / swapnadosh framing in Indian context)
- **Loss of virility / vigour / vital strength**
- **Frigidity** (relevant to women's wellness Phase 3)

This applies to *any* advertising medium — print, OOH, TV, paid digital, email, WhatsApp broadcast, organic social where an organic post functions as advertising.

| ❌ Banned register | Why |
|---|---|
| *"Cures premature ejaculation"* | Direct violation of Schedule |
| *"Treatment for impotence"* | Schedule item |
| *"Cure for ED"* | Schedule item; also a fabricated claim |
| *"Restores manhood / virility / male power"* | Schedule item (loss of virility) |
| *"Permanently increases testosterone"* | Therapeutic claim + unverified |
| *"Stops nightfall forever"* | Schedule item (spermatorrhoea), absolute language |
| *"Bigger, harder, longer — guaranteed"* | Performance guarantee + sexual function |
| *"Banned in [country], available here"* | Implies regulatory evasion |
| *"100% safe, no side effects"* | Absolute safety claim |
| *"Doctor-approved miracle"* | Therapeutic guarantee + unverifiable |
| *"Ayurvedic Viagra"* | Drug-class claim by analogy + Schedule |
| *"Recommended by [number] doctors"* if unverifiable | ASCI fabrication |
| *"Trusted by 1 lakh+ Indians"* if unverifiable | ASCI inflation |

### 5.3 ASCI red-flag phrases checklist

ASCI's *Code for Self-Regulation of Advertising Content in India* and *Guidelines for Health & Personal Care Products* require:

- Claims be substantiated with credible evidence (study, license, certified data).
- Disclaimers be visible and at the same prominence as the claim.
- Influencer disclosures (`#ad`, `#sponsored`) on every paid placement.
- No comparative claims unless substantiated.
- No fear-based marketing exploiting insecurity ("Your wife is unhappy because…").

Specifically forbidden in our category:

- "Magic", "miracle", "secret", "ancient cure"
- Before/after photography for any condition in the Magic Remedies Act schedule
- Patient testimonials that imply cure
- Doctor endorsements that don't show name + qualification + reg number + disclosure
- Any imagery suggesting sexual performance as proof of efficacy

### 5.4 Safe rewrites

| ❌ Original | ✅ Compliant rewrite |
|---|---|
| Cures premature ejaculation in 30 days | Daily Ayurvedic support that may help with steadier stamina; most users see subtle changes around week 3-4 with consistent use and lifestyle adjustments. |
| Restore your manhood | Daily support to feel more like yourself again. |
| 100% guaranteed results | 90-day money-back if you complete a course and don't see improvement. |
| Doctor-approved miracle pill | Recommended by 4 of 5 doctors on our panel for mild-to-moderate cases — see their profiles below. |
| Stops nightfall forever | Some users find that lifestyle changes plus a daily Ayurvedic supplement reduce frequency over weeks. Talk to a doctor if it's bothering you. |
| Ayurvedic Viagra | A 12-week daily Ayurvedic protocol — not an on-demand pill. If you need an on-demand option, your doctor will discuss prescription pathways. |
| Cure for ED | Erection difficulties have many causes. Our protocol screens for them first; supplements are one part of an evidence-based plan. |
| Trusted by 1 lakh+ Indians | Reviewed by Dr. [Name], BAMS, MD, NMC reg #[X] · AYUSH-licensed · Third-party tested batch. |

### 5.5 Sign-off rule

Before any creative goes live in paid media, the legal/compliance reviewer signs the asset (with name, date, asset hash). The signed PDF is archived in the compliance folder for at least 7 years (defensive against later complaints).

---

## 6. Doctor Consultation SOP

> Designed to satisfy the Telemedicine Practice Guidelines, 2020 issued by the Board of Governors / NMC ("the 2020 Guidelines"), DPDP Act 2023 obligations, and our internal standard of care.

### 6.1 Pre-consult intake

The user has already completed the symptom quiz. Pre-consult intake captures the additional clinical information the 2020 Guidelines require for safe Rx, and flows directly to the doctor's review screen.

| Field | Required | Notes |
|---|---|---|
| Verified phone (OTP) | Y | 2020 Guidelines §3.4 — patient identification |
| Date of birth | Y | Age verification + pediatric exclusion |
| Pincode | Y | For in-person referral routing |
| Current medications | Y | Free text + interaction-screen list |
| Known allergies | Y | — |
| Active medical conditions | Y | Diabetes, hypertension, heart disease, depression/anxiety, thyroid |
| Prior surgery (within 2 years) | Y | — |
| Substance use (alcohol, tobacco, recreational) | Y | Honest answers required for safety |
| Photo of any prior prescription | Optional | S3 private bucket only; encrypted at rest |

### 6.2 Consult flow

| Phase | Duration | Doctor task |
|---|---|---|
| 1. Identity & consent | 1 min | Confirm name, DOB, pincode; verify telemed consent on file |
| 2. History | 5 min | Open question, focused symptom, time-course, severity (PEDT or IIEF-5 if PE/ED) |
| 3. Risk screen | 3 min | Cardiovascular, metabolic, mental health, medications, red flags |
| 4. Plan | 4 min | Discuss options: lifestyle, behavioural, AYUSH, allopathic Rx (if appropriate); set realistic timeline |
| 5. Documentation | 2 min | Issue Rx if applicable; schedule Day-21 follow-up |

Total target: 15 minutes. Hard cap: 25 minutes.

### 6.3 Prescription template (2020 Guidelines compliant)

```
[BRAND] · Telemedicine Prescription
─────────────────────────────────────────────────────────────────
Patient ID:   [hashed]
Patient name: [first name only on the rendered copy; full name in audit]
Age / Sex:    [age] / [sex]
Date of Issue: [DD MMM YYYY · HH:MM IST]

Chief Complaint: [brief]
History summary: [summary]
Risk screen: [findings]
Allergies: [list or "Nil reported"]
Current medications: [list or "Nil reported"]

Diagnosis / Working impression: [text]

Plan
1. Lifestyle: [bulleted]
2. Behavioural: [bulleted, if applicable]
3. AYUSH protocol (if applicable): [name, dosage, duration]
   AYUSH Lic #:  [XX/XX/XXXX]
4. Allopathic Rx (if applicable):
   - Medication, strength, dose, route, frequency, duration, total qty
   - Schedule classification (List O / A / B per 2020 Guidelines)

Cautions / What to watch for:
[bulleted, plain language]

Follow-up: Day 21 free follow-up. Earlier if [trigger].

─────────────────────────────────────────────────────────────────
[Doctor's name]
[BAMS / MBBS, MD …]
NMC Registration #: [XXXXX-XXXXX]
[Digital signature + timestamp]

This prescription is valid for [validity period] only. Issued under the
Telemedicine Practice Guidelines, 2020.
```

The PDF is stored encrypted in S3 private bucket with retention until `Prescription.retentionUntil` (≥3 years per 2020 Guidelines; we hold 7).

### 6.4 Restricted drug list — telemedicine boundaries

| List | Examples relevant to category | Telemed posture |
|---|---|---|
| **List O** | Vitamins, OTC analgesics, ORS, multivitamins, Ayurveda OTC | Allowed via chat / video / voice |
| **List A** | Prescription medicines re-prescribed within 6 months of in-person consult | Allowed via **video** consult only |
| **List B** | Add-on / dose-modification of an existing in-person Rx | Allowed via video, with documentation |
| **Schedule H** | **Sildenafil, Tadalafil, Vardenafil**, SSRI/SNRI antidepressants, antihypertensives | **Not first-time on telemedicine.** Patient must have a recent in-person consult; we route to in-person referral |
| **Schedule X** | Buprenorphine, narcotics, certain sedatives | **Not on telemedicine.** Refer in-person, period |
| **Schedule H1** | Selected antibiotics, anti-TB | **Out of scope** for our category |

**Practical rule for our doctors:** If the user benefits from sildenafil/tadalafil and has no in-person Rx history, we do not Rx via our platform. We say so plainly and refer to a registered online pharmacy or an in-person urologist. This is non-negotiable.

### 6.5 Red-flag symptoms — mandatory in-person referral

The doctor must refer the patient for in-person evaluation (urology / cardiology / endocrinology / psychiatry, as appropriate) if any of the following are present. The protocol is paused or never starts:

- Chest pain on exertion or at rest
- Shortness of breath, especially on mild exertion
- Sudden, severe headache or new-onset visual changes
- Painful erection lasting > 4 hours (priapism — emergency)
- Blood in semen / urine
- Testicular pain or palpable mass
- New-onset, rapidly progressive ED in a man under 40 (workup for vascular / endocrine cause)
- Persistent suicidal ideation or active depression
- HbA1c ≥ 9% (uncontrolled diabetes — sexual symptoms unlikely to improve until glycaemic control is addressed)
- Blood pressure ≥ 160/100 in a previously normotensive person
- Use of nitrates or alpha-blockers without cardiology involvement
- History of MI, stroke, or unstable cardiac disease in the past 6 months

Doctors document the referral in the consult notes; the user receives the referral note via email and WhatsApp.

---

## 7. Ingredient Database — Top 10

> Each monograph: Traditional use → Modern research summary (with citations) → Dosage range → Contraindications → Interactions → AYUSH approval status. Internal reviewers verify before any new SKU using the ingredient ships.

### 7.1 Ashwagandha (*Withania somnifera*) — root extract

- **Traditional use (Ayurveda):** Rasayana (rejuvenative) and *vajikarana* (vitality-supportive). Used for fatigue, sleep, libido, recovery.
- **Modern research summary:** Multiple RCTs of standardised root extract (KSM-66, Sensoril, others) report reductions in perceived stress and serum cortisol over 8 weeks (~20-28% vs placebo)¹·². Smaller RCTs show modest improvements in serum testosterone and exercise-related performance parameters in adult males³. Effect on sexual function is suggestive but inconsistent; trials are small and heterogeneous.
- **Dosage range (adult):** 300–600 mg/day of standardised root extract (≥5% withanolides), in divided doses. Higher doses (>1200 mg) without clinical supervision are not advised.
- **Contraindications:** Pregnancy (insufficient data; traditionally avoided), thyroid hyperfunction (may further increase T4/T3), autoimmune flares, active infection, scheduled surgery within 2 weeks.
- **Interactions:** Sedatives (additive sedation), thyroid medications (may potentiate), immunosuppressants (theoretical interference), antidiabetics (additive hypoglycaemia possible).
- **AYUSH status:** Listed in the *Ayurvedic Pharmacopoeia of India*; widely AYUSH-licensable as a single-ingredient or compound formulation.
- **References:** ¹ Lopresti AL et al., *Medicine* 2019; ² Chandrasekhar K et al., *Indian J Psychol Med* 2012; ³ Wankhede S et al., *J Int Soc Sports Nutr* 2015.

### 7.2 Shilajit (purified *Asphaltum punjabianum* / mineral pitch)

- **Traditional use:** Rasayana, *yogavahi* (carrier of other actives), used for vitality, energy, and reproductive support. Centuries of use across Himalayan Ayurveda.
- **Modern research summary:** Small RCT showed an increase in serum total testosterone, free testosterone, and DHEA in healthy men aged 45-55 over 90 days at 250 mg twice daily¹. Limited human data on sexual-function endpoints. Animal data suggest improvements in spermatogenesis parameters.
- **Dosage range (adult):** 100–500 mg/day of purified, lab-tested shilajit. Source matters — unpurified shilajit can carry heavy metals and microbial contamination.
- **Contraindications:** Iron-overload disorders (haemochromatosis, sickle-cell with high ferritin), active gout. Not for pregnancy.
- **Interactions:** Iron supplements (may compound iron load), antidiabetics (theoretical), nephrotoxic drugs (caution given variable mineral content).
- **AYUSH status:** Listed in the *Ayurvedic Pharmacopoeia of India*. Heavy-metal testing per batch is mandatory (per AYUSH ASU&H Drug regulations). Always require COA.
- **References:** ¹ Pandit S et al., *Andrologia* 2016.

### 7.3 Safed Musli (*Chlorophytum borivilianum*) — root

- **Traditional use:** *Vajikarana*; used for stamina, libido, recovery in classical Ayurveda.
- **Modern research summary:** Several small Indian trials suggest improvement in libido and recovery markers in young adults; quality of evidence is moderate. Animal data more robust.
- **Dosage range (adult):** 250–500 mg/day of standardised root powder.
- **Contraindications:** Pregnancy. Caution with diuretic use.
- **Interactions:** Antidiabetics (additive hypoglycaemia possible), diuretics.
- **AYUSH status:** Listed in API; common in compound formulations for *vajikarana*.

### 7.4 Kaunch beej (*Mucuna pruriens*) — seed

- **Traditional use:** Sexual vitality, neurological support; classical use for *shukra* (reproductive vitality).
- **Modern research summary:** Contains naturally-occurring L-DOPA. RCTs in male infertility cohorts have shown improvement in semen parameters and serum testosterone over 12 weeks at 5 g of standardised seed powder daily¹.
- **Dosage range (adult):** 100–300 mg/day of standardised extract (15-30% L-DOPA), or 5 g/day of seed powder under supervision.
- **Contraindications:** Parkinson's disease patients on L-DOPA therapy (additive effect — must be supervised by neurologist), psychiatric disorders involving dopamine pathway, pregnancy, breastfeeding, surgery within 2 weeks.
- **Interactions:** L-DOPA, MAOIs, SSRIs/SNRIs (serotonin syndrome risk), antipsychotics, antihypertensives.
- **AYUSH status:** Listed in API. Note: many formulations don't standardise L-DOPA content — quality control essential.
- **References:** ¹ Shukla KK et al., *Fertil Steril* 2009.

### 7.5 Gokshura (*Tribulus terrestris*) — fruit

- **Traditional use:** Urinary and reproductive support; classical *vajikarana*.
- **Modern research summary:** Trials are mixed. Better-designed RCTs in men with low libido or mild ED suggest modest improvements in International Index of Erectile Function (IIEF-5) scores at 750-1500 mg/day over 12 weeks¹. Effect on serum testosterone in eugonadal men is **not** consistently demonstrated.
- **Dosage range (adult):** 500–1500 mg/day of standardised extract (≥45% saponins).
- **Contraindications:** Pregnancy (uterine activity), prostate disorders (clinical caution).
- **Interactions:** Antidiabetics, antihypertensives, lithium.
- **AYUSH status:** Listed in API.
- **References:** ¹ Kamenov Z et al., *Maturitas* 2017.

### 7.6 Ginseng — Panax ginseng (Korean) / Panax quinquefolius (American)

- **Traditional use:** Energy and vitality (TCM and Ayurveda-adjacent use). Not part of classical Ayurveda but included here as Indian formulators frequently use it.
- **Modern research summary:** Cochrane review of red ginseng for ED found a modest, possibly clinically meaningful improvement in IIEF score over placebo¹.
- **Dosage range (adult):** 600–1000 mg/day standardised extract (≥4% ginsenosides).
- **Contraindications:** Hypertension (uncontrolled), pregnancy, bleeding disorders, scheduled surgery within 2 weeks.
- **Interactions:** Anticoagulants (warfarin INR shifts reported), antidiabetics, MAOIs, stimulants, immunosuppressants.
- **AYUSH status:** Not in classical API but commonly included in licensed Ayurvedic proprietary medicines as an *adjuvant*; FSSAI route also possible for nutraceutical positioning. Classification must be locked at SKU level.
- **References:** ¹ Cochrane Database Syst Rev 2021 (ginseng for ED).

### 7.7 Tulsi (*Ocimum sanctum* / Holy Basil)

- **Traditional use:** Adaptogen, immunomodulator, respiratory support.
- **Modern research summary:** Small RCTs report reductions in perceived stress and improvements in metabolic markers over 8-12 weeks at 300-500 mg of standardised extract daily¹.
- **Dosage range:** 300–1200 mg/day standardised extract.
- **Contraindications:** Pregnancy, fertility planning (animal data on fertility — caution), bleeding disorders.
- **Interactions:** Antidiabetics, anticoagulants.
- **AYUSH status:** Classical herb; widely API-listed.
- **References:** ¹ Jamshidi N, Cohen MM, *Evid Based Complement Alternat Med* 2017.

### 7.8 Brahmi (*Bacopa monnieri*)

- **Traditional use:** *Medhya rasayana* — cognitive and nervine support. Used historically for anxiety and concentration.
- **Modern research summary:** Meta-analyses of 9 RCTs in adults show modest improvement in cognitive measures over 12 weeks at 300-450 mg standardised extract daily¹.
- **Dosage range:** 300–450 mg/day standardised to ≥20% bacosides.
- **Contraindications:** Bradyarrhythmia, GI obstruction, pregnancy, breastfeeding.
- **Interactions:** Cholinergic drugs (additive), thyroid medications, calcium channel blockers (theoretical).
- **AYUSH status:** Classical, API-listed.
- **References:** ¹ Kongkeaw C et al., *J Ethnopharmacol* 2014.

### 7.9 Vidari (*Pueraria tuberosa*) — tuber

- **Traditional use:** *Vajikarana*, rejuvenative. Used in classical Ayurveda for reproductive support.
- **Modern research summary:** Limited human data; animal studies suggest androgenic and adaptogenic activity.
- **Dosage range:** 1-3 g/day powder, or equivalent standardised extract.
- **Contraindications:** Pregnancy, hormone-sensitive cancers (theoretical, isoflavone content).
- **Interactions:** Hormonal therapies (theoretical).
- **AYUSH status:** API-listed.

### 7.10 Yashtimadhu (*Glycyrrhiza glabra* / Liquorice)

- **Traditional use:** Anti-inflammatory, soothing; included in compound formulations for digestive and respiratory support.
- **Modern research summary:** Active compound glycyrrhizin can elevate cortisol and lower testosterone at high doses or prolonged use²·³ — *highly relevant* to our category. We exclude it from any men's-health formulation despite its broader Ayurvedic standing.
- **Dosage range:** N/A — not used in our SKUs given the testosterone-suppression risk.
- **Contraindications:** Hypertension, hypokalaemia, diabetes, pregnancy, hormone-sensitive cancers.
- **Interactions:** Diuretics, corticosteroids, digoxin, antihypertensives.
- **AYUSH status:** API-listed; included here as an *exclusion* note for transparency, not as an active in our SKUs.
- **References:** ² Armanini D et al., *J Endocrinol Invest* 2003; ³ Sabbadin C et al., *Int J Endocrinol* 2017.

---

## Appendix A — Editorial constants

- **Citations:** Numbered, PubMed/DOI-linked, AMA-style.
- **Units:** SI (mg, g, mL); Indian rupees (₹); Indian numbering (1,49,000) for amounts ≥ 1,00,000.
- **Names:** First-name only in published testimonials; doctor names in full + qualifications + NMC reg #.
- **Hindi:** Devanagari script for terms used in Hindi context; Roman Hinglish for casual SMS/WA copy.
- **Article frontmatter (MDX):** `title`, `slug`, `topic`, `excerpt`, `readMinutes`, `publishedISO`, `lastReviewedISO`, `reviewedBy: { name, qualifications, regNumber }`, `relatedProducts: [slug]`, `citations: [{ id, label, doi, url }]`.

## Appendix B — Audit log requirements per article

Stored in CMS or as MDX frontmatter:

```yaml
review_log:
  - role: writer
    name: [...]
    completedAt: 2026-04-12T10:00Z
  - role: medical_reviewer
    name: Dr. A. Mehta
    qualifications: BAMS, MD (Ayurveda)
    nmcRegNumber: NMC-XXXXX-XXXXX
    decision: approved
    notes: "Adjusted dose ranges in §3 to match API; flagged §5 for compliance review."
    completedAt: 2026-04-13T14:00Z
  - role: compliance_reviewer
    name: [...]
    decision: approved
    notes: "No Magic Remedies Act issues; consent disclaimer added."
    completedAt: 2026-04-14T11:00Z
  - role: content_director
    name: [...]
    decision: published
    completedAt: 2026-04-15T09:00Z
nextReviewDue: 2027-04-15
```

## Appendix C — Reviewer's pre-publish checklist

- [ ] No Schedule item from Magic Remedies Act 1954 used as a treatment claim
- [ ] No "cure", "permanent", "miracle", "guaranteed" anywhere in body or headline
- [ ] Every numeric claim has an inline citation
- [ ] Every cited study verified accessible (link works; abstract matches the claim made)
- [ ] At least one disclaimer appropriate to the page type is present
- [ ] Doctor of Record byline includes name + qualification + NMC reg #
- [ ] Pregnancy / interaction warnings present where ingredients are mentioned
- [ ] Hindi text reviewed by a native speaker (if Hindi article)
- [ ] Title, meta description, and OG image checked for tab-title discretion (no condition name in browser title)
- [ ] Internal links to /quiz, /consult present where appropriate
- [ ] All images have descriptive alt text; no stock photo of a "concerned man"
- [ ] Last reviewed date set to today; next review due 12 months from today
