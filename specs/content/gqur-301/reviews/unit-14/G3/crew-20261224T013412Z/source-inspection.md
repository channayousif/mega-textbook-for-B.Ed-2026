# Source inspection - GQUR-301 Unit 14 G3, cycle 2 (c5070b5a-13bd-427d-81d6-ae5339e6ed30)

Live pages fetched 2026-12-24T01:37Z with curl, all HTTP 200. SHA-256 is of the bytes received.
None of these passages is in the frozen bundle: the manifest binds only `sources/texts/lane2023.md`,
which has no estimation or confidence-interval text. They are supplementary evidence only.

- `conf.html` sha256 7442b8269994ad97dafc95ef87ee9d5642ca6fc82e806206543b52da48aff9e5
- `char.html` sha256 86ebc4bd3d56b386a5fec788e21f5b62fb9b262999608d84009320499b7d93f5
- `mean.html` sha256 961faeb650082612860d14796e7499fe6c0cc0166f83737bbbbf8a0cf2930c1d
- `nist.html` sha256 0ad685ae5775b4930afade31b03d4d13237198ae8be8c7121775e1bd8bbb3287
- `os80.html` sha256 645bcd16df2f804f743c945992b184893f8dc1e2eb2286ff0373d87d26b38c2b
- `os81.html` sha256 030f9d92c2f5b9ad153f17de93cb60d92c4677518abe202b7efc123bb32453d1
- `os82.html` sha256 64e6f10b9c5776e08cd0a5874246c02a5e0bf35af71dfa8cf8ef09afb7d09e3c

(conf, char, mean: onlinestatbook.com/2/estimation/{confidence,characteristics,mean}.html; nist:
itl.nist.gov/div898/handbook/eda/section3/eda352.htm; os80, os81, os82: OpenStax Introductory
Statistics 2e, Chapter 8 introduction, Section 8.1, Section 8.2.)

| Unit claim | Passage read | Result |
|---|---|---|
| topic-01: the sample mean is unbiased (Lane Ch 10) | characteristics: "the sample mean is an unbiased estimate of mu ... there is no systematic tendency for sample means to either under or overestimate mu" | Supported; the old chapter locator error is fixed |
| topic-01 Further reading: OpenStax covers point estimates | 8.1: "The sample mean x-bar is the point estimate of the unknown population mean mu"; the Chapter 8 introduction covers means and proportions | Supported |
| topic-02 Step 3: about 95 per cent of intervals capture the true value (NIST 1.3.5.2) | "a 95 % confidence interval does not mean that there is a 95 % probability that the interval contains the true mean ... the level of confidence is associated with the method" | Supported |
| topic-02 Step 3: "Lane, 2023, Chapter 10 notes that some practitioners informally express this as subjective confidence" | confidence: "It is reasonable, although not required by the laws of probability, that one adopt a subjective probability of 0.95 that a 95% confidence interval, as typically computed, contains the parameter in question" | Misattributed. Lane does not mention practitioners or informality; he himself calls a subjective probability reasonable |
| topic-02 Step 3: z* = 1.96 (OpenStax 8.1) | 8.1 applies "when the population standard deviation is known" | Value supported; the condition is omitted, and the unit has only s |
| topic-02: z* with s at n = 15, "following standard quantitative reasoning curricula" | Lane, mean: "You should use the t distribution rather than the normal distribution when the variance is not known and has to be estimated from sample data"; OpenStax 8.2: "the practice now is to use the Student's t-distribution whenever s is used as an estimate for sigma"; NIST limits use t(1 - alpha/2, N - 1) | Contradicted by all three mapped sources; no curriculum is cited for the claim |
| topic-02: a larger n narrows the interval | NIST: "As N increases, the interval gets narrower" | Supported |

`lock2008` is declared bibliographic level only under D-2026-0001 and no unit prose relies on it.
The declaration is honest.
