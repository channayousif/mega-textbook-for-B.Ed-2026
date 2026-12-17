# Source inspection - GQUR-301 Unit 6 (cycle 2, 2026-12-17)

1. `lane2023` (Lane, 2023, Chapter 3, Measures of Variability, `https://onlinestatbook.com/2/summarizing_distributions/variability.html`): supports range, population variance as average squared deviation, `n - 1` sample divisor, and standard deviation as square root of variance.
2. `openstax-stats` (Illowsky & Dean, 2023, Section 2.7, `https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data`): supports squaring deviations (non-negative, zero stays zero), standard deviation in original units, distance in SDs, and approximate nature of the two-SD rule of thumb.
3. `nist-sematech` (NIST/SEMATECH e-Handbook, Section 1.3.5.6, `https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm`): supports range using only extrema and variance/SD sensitivity to tail values.
4. `pbs-census2023` (Pakistan Bureau of Statistics, *National Census Report 2023*, Executive Summary, printed p. 4, `https://www.pbs.gov.pk/wp-content/uploads/2020/07/National-Census-Report-2023.pdf`): independently verified via web search against PBS 7th Population and Housing Census 2023 reported population shares: Punjab 52.87%, Sindh 23.06%, Khyber Pakhtunkhwa 16.92%, Balochistan 6.17%, ICT 0.98% (sum 100.00%). Assessment calculations in ERQ 5 are derived from these five shares.

Chatfield (1983) remains bibliographic-only in Further reading with no content claims.
