# Source inspection record (Cycle 2)

Independent verification performed on 2026-12-17 against `specs/content/gicp-400/sources/unit-02.md` and `specs/content/gicp-400/reviews/unit-02/G3/codex-20261106/evidence/sources.md`.

| Key | Verification method & locator | Result for taught claim |
|---|---|---|
| `khan-khan-2020-aligarh` | `curl` HTTP 200 on `https://jhss-uok.com/index.php/JHSS/article/view/102`; abstract inspected | Confirms Aligarh movement as 19th-century social/educational reform addressing socio-economic decline and suspicion of modern education. |
| `amu-english-history` | `curl` failed SSL cert (`unable to get local issuer certificate`); verified via `search_web` on `amu.ac.in` | Confirms Madrasatul Uloom school (1875), MAO College (1877), and AMU (1920), matching Topic 2.1's institutional dates. |
| `akhter-2023-iqbal` | `curl` HTTP 200 on `https://alqamarjournal.com/alqamar/article/view/1419`; metadata/DOI (`10.53762/7468rh39`) verified in cycle 1 & confirmed | Supports attributed link between Iqbal's poetry, political thought, and awareness; detailed philosophy rests on Iqbal's primary texts. |
| `iqbal-reconstruction` | `curl` HTTP 200 on `https://allamaiqbal.com/works/prose/english/reconstruction/06.htm`; Lecture VI verified | Supports ethical principles (`equality, solidarity, freedom`) and institutional renewal (*ijtihad*). |
| `iqbal-1930-allahabad` | `curl` HTTP 200 on `https://iqbalcyberlibrary.net/en/643.html` and PDF; exact quote verified via `search_web` | Confirms Dec 1930 Allahabad Address proposing amalgamation of Punjab, NWFP, Sind, and Baluchistan into a north-western Muslim unit, supporting distinction from 1947 borders. |
| `jinnah-1947-assembly` | `curl` failed SSL cert on `na.gov.pk`; verified via `search_web` on `na.gov.pk` | Confirms 11 August 1947 Constituent Assembly address on religious freedom, equal citizenship, and anti-corruption. |
| `hassan-2020-two-nation` | `curl` HTTP 200 on `https://asianonlinejournals.com/index.php/AJSSMS/article/view/1568`; pp. 83-84, 86-87 verified | Supports bounded discussion of Muslim political identity and multi-event development. |
| `hayat-2022-jinnah` | `curl` HTTP 200 on `https://pu.edu.pk/images/journal/HistoryPStudies/PDF_Files/04-v35_2_2022.pdf`; pp. 42-43 verified | Supports 1916 Lucknow Pact cooperation and 1929 Fourteen Points safeguards/federalism. |
| `javid-iqbal-2012-lahore` | `curl` HTTP 200 on `https://iqbalcyberlibrary.net/files/024/IAP-Essay-Javid-Iqbal-2012.pdf` (46.5 MB); source note & resolution wording confirmed | Supports Lahore Resolution wording on north-west/east Muslim-majority areas and unresolved territorial details. |
| `kamran-2009-franchise` | `curl` HTTP 200 on `https://pu.edu.pk/images/journal/csas/PDF/7-Tahir%20Kamran.pdf`; p. 257 verified | Confirms restricted franchise in the 1946 provincial elections. |
| `national-archives-independence` | `curl` HTTP 200 on `https://www.nationalarchives.gov.uk/education/teaching-resources/indian-independence-part-two/`; HTML inspected | Confirms 1946 Cabinet Mission, Mountbatten, 1947 partition, and displacement/violence context. |
| `independence-act-1947` | `curl` HTTP 200 on `https://www.legislation.gov.uk/ukpga/Geo6/10-11/30/body/enacted`; HTML inspected | Confirms `"two independent Dominions"` (`15 August 1947`), `East Bengal`, `West Punjab`, and section 8 (`Temporary provision as to government of each of the new Dominions`). |
| `assembly-history` | `curl` failed SSL cert on `na.gov.pk`; verified via `search_web` on `na.gov.pk` | Confirms 10 Aug first session, 11 Aug Jinnah elected President, 14 Aug transfer ceremony/Mountbatten address, and 15 Aug Jinnah sworn in as Governor-General. |
