# Sources consulted - EFMP-302 Unit 2 (Models and Frameworks of Professional Ethics and Behaviors)

Per `specs/007-content-depth-standard/contracts/sources-consulted.md`. Every key cited in
`specs/content/efmp-302/coverage/unit-02.md` appears here, and every key here is cited both in
prose and in a per-topic `## Further reading` section.

Verified 2026-09-14. `bebeau1999` and `ehrich2011` were confirmed against the **Crossref
registry** (title, authors, journal, year, volume, issue and pages all match). Direct fetch of
publisher landing pages is blocked from this host: SAGE, Taylor & Francis and UNESCO all return
HTTP 403 to it, while other DOIs resolve normally from the same machine, so the 403s are a
network condition rather than evidence about the URLs. Verification therefore went through the
DOI registry, which is the authoritative record.

## Source gaps, after the G3 review (2026-09-15)

Three gaps, revised after review. The first two were declared at drafting; the second was
declared **wrongly**, and the third was missed entirely.

- **Rest's four-component model** (U2-10) is named in the guide with no reference and is grounded
  in `bebeau1999`, in which Rest is a co-author. The citation is Crossref-verified, but **the full
  text could not be retrieved** from this host (SAGE 403, the author-hosted copy 403, no open
  location reported). The prose is written to attribute the model to Rest and only the exposition
  to the 1999 paper. The claim that the paper sets out the failure mode of each component is
  **unverified against the source text** and should be checked before this unit is certified.
  **Update 2026-10-19 (G3 feat023-r2 advisory repair):** the full text was read from the copy
  hosted on co-author Narvaez's university page
  (`https://sites.nd.edu/darcianarvaez/files/2025/03/Bebeauetal1999pub.pdf`, a JSTOR scan of
  pp. 18-26). Under "The Four Component Model" it defines all four components as the unit does,
  says of Component 4 that without it a person "won't follow through ... and moral behavior will
  fail", explains Component 3 failures (the assassin example) apart from Components 1 and 2,
  states that "all four processes of morality need to be fostered" and that the framework's value
  "lies in its usefulness for understanding the reasons for moral failing". This supports the
  unit's "fail any one" claim. The paper does **not** tabulate a failure and remedy per stage,
  so the topic-03 table stays labelled as the unit's own gloss. It also says the model is "not
  ... a linear decision-making model"; topic-03 now states this beside the central claim (EN and
  UR), since fig-U2-5 draws the components as a sequence.
- **NACTE guidelines** (U2-09). The drafting note claimed these resolve to `npst-pakistan-2009`
  because NACTE "publishes no separate code of ethics" and accredits against the national
  standards. **That was wrong**, and it was an argument from a failed search rather than from a
  document. Review evidence indicates NACTE does publish its own accreditation standards for
  teacher education programmes, in which the national standards appear as one indicator. Neither
  the reviewer's finding nor the original claim could be re-verified from this host, which cannot
  reach `nacte.org.pk` at all. The unsupported sentence has been removed from `topic-02.mdx` and
  from the assessment bank, and the reference is now recorded as an **unresolved gap** in
  `specs/gaps.md` rather than filled with a substitute.
  **Update 2026-12-25 (owner ruling D-2026-0118 E):** `nacte.org.pk` answers from this host again, and
  the council's own standards were read in full text. Both the 2009 and the 2026 editions deal with
  conduct (`nacte2009`, `nacte2026`). They bind teacher-education institutions, not school teachers,
  and topic-02 says so. The guide still does not say which document it means, and topic-02 says that too.
- **The four-step Empathy, Context, Reflect, Action framework** (U2-11) has **no source**. It was
  mapped to `ehrich2011` at drafting; that paper contains a different, five-part critical-incident
  model. The framework is named in the course guide and is taught here as guide-given, with a
  `no-external-source` row below and an entry in `specs/gaps.md`.
  **Update 2026-12-25:** searched again on the open web. The four step names together return only this
  textbook. Under D-2026-0118 E it stays taught as guide-given and marked as having no source.

Two further citation defects found at G3 and corrected in prose: `ehrich2011` was described as
having *found* that teachers weigh institutional against pupil interests, when the paper is
conceptual and illustrated by constructed scenarios; and its model's competing forces were
misstated, including placing the pupil at a centre occupied by the decision maker.


## Unverifiable sources

Bound excerpts could not be committed for these keys. Recorded here so `check:depth-gate`
and any G3 reviewer see the limitation explicitly rather than inferring it from silence.

- npst-pakistan-2009: Government of Pakistan primary document. Every route failed to this host and to both reviewing sessions: itacec.org HTTP 401/403, nacte.org.pk HTTP 404. ERIC and Crossref answered normally in the same sessions, so this is per-host access rather than absence. Could not be retrieved on 2026-09-19. Owner ruling 2026-09-19 (D-2026-0001): flag and proceed.
- unesco-teacher-ethics: UNESCO / International Task Force on Teachers (2019). Cloudflare HTTP 403 from unesdoc, its PDF path and teachertaskforce.org. Same key and same failure as Unit 4. Could not be retrieved on 2026-09-19. Owner ruling 2026-09-19 (D-2026-0001): flag and proceed.
- carr2000: Print-only book (Routledge), no URL or DOI, not retrievable by this host. Same key as Units 1 and 4. Could not be retrieved on 2026-09-19. Owner ruling 2026-09-19 (D-2026-0001): flag and proceed.
- icka2024: Ucitel/Teacher 27: 99-107. Existence confirmed via third-party citation only; no abstract or full text reachable. Same key as Unit 1. Could not be retrieved on 2026-09-19. Owner ruling 2026-09-19 (D-2026-0001): flag and proceed.

| Key | Citation | URL/DOI | Supports | Kind |
|---|---|---|---|---|
| carr2000 | Carr, D. (2000). *Professionalism and ethics in teaching*. Routledge. | (print) | topic-01.mdx U2-01 (professional ethics as role-attached standards), U2-02 (the teacher-pupil relationship as the ground of teaching's ethical claim) | guide-required |
| icka2024 | Icka, E., & Kochoska, J. (2024). The influence of teachers as an ethical model on students' development. *Teacher*, 27, 99-107. | https://doi.org/10.20544/teacher.27.12 | topic-01.mdx U2-03 (the teacher as an ethical model pupils learn conduct from), U2-04 (routine acts as the site of ethical influence) | guide-required |
| unesco-teacher-ethics | UNESCO / International Task Force on Teachers (2019). *Global framework of professional teaching standards*. | https://unesdoc.unesco.org/ark:/48223/pf0000372167 | topic-02.mdx U2-05, U2-06 (conduct toward students and in practice), U2-09 (the international level of the code stack); topic-04.mdx U2-14 (confidentiality, social media and equity) | curated-supplementary |
| npst-pakistan-2009 | Government of Pakistan, Ministry of Education, Policy & Planning Wing (2009). *National Professional Standards for Teachers in Pakistan*. | https://itacec.org/document/2015/7/National_Professional_Standards_for_Teachers.pdf | topic-02.mdx U2-07, U2-08 (conduct toward parents, community and colleagues), and the national level of the code stack in; the artefact NACTE accredits against | curated-supplementary |
| nacte2009 | National Accreditation Council for Teacher Education (2009). *National Standards for Accreditation of Teacher Education Programs*. Higher Education Commission, Pakistan. | https://nacte.org.pk/Documents/Download/12 | topic-02.mdx U2-09 (what the Pakistani accreditation body asks of teacher-education institutions on conduct: a written code, and follow-up) | curated-supplementary |
| nacte2026 | National Accreditation Council for Teacher Education (2026). *Revised Accreditation Standards, Elements and Indicators*. | https://nacte.org.pk/Documents/Download/5 | topic-02.mdx U2-09 (the standards in force since January 2026: adherence to a code of ethics, and a way to deal with breaches) | curated-supplementary |
| bebeau1999 | Bebeau, M. J., Rest, J. R., & Narvaez, D. (1999). Beyond the promise: A perspective on research in moral education. *Educational Researcher, 28*(4), 18-26. | https://doi.org/10.3102/0013189X028004018 | topic-03.mdx U2-10 (the four components: sensitivity, judgement, motivation, character, and the failure mode of each) | curated-supplementary |
| ehrich2011 | Ehrich, L. C., Kimber, M., Millwater, J., & Cranston, N. (2011). Ethical dilemmas: A model to understand teacher practice. *Teachers and Teaching: Theory and Practice, 17*(2), 173-185. | https://doi.org/10.1080/13540602.2011.539794 | topic-03.mdx U2-12 (recognising a dilemma and naming the forces at play); topic-04.mdx U2-13 (dilemmas as competing legitimate claims rather than right versus wrong); topic-04.mdx U2-14 (the dilemma exchange activity) | guide-required |
| no-external-source | The four-step Empathy, Context, Reflect, Action framework is named in the course guide's Unit 2 outline with no reference, and no verifiable source for it was found. Taught as guide-given; escalated in `specs/gaps.md`. | (none) | topic-03.mdx U2-11 | no-external-source |
