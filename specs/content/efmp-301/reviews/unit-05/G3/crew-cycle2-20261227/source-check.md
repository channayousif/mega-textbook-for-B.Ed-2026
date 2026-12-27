# Source check, 2026-12-27

Fetched 2026-12-27T14:36Z and read for this review (local copies not committed; hashes identify the bytes):

- https://openstax.org/books/psychology-2e/pages/7-4-what-are-intelligence-and-creativity
  sha256 03004cc5e5b3986e492618b5eeb25f16b2300f6c45312fabbed8f2ceb3d09309
- https://openstax.org/books/psychology-2e/pages/7-5-measures-of-intelligence
  sha256 a62088dc89e6f11db6c439b2221e82c54a873eaa65806280b128050c55a38c9b
- https://home.cc.umanitoba.ca/~seifert/EdPsy2009.pdf
  sha256 4905ee1ace211495bfd4abed3f9ab045beafddcfaf4b6e229c56f460cbca28b5

rohrer2012 and vosniadou2001 were checked against their bound excerpts only, not re-fetched.

## Quotations

All 20 direct quotations in the two topics match their source. The automated comparison below reports
two misses that are markup artefacts, both confirmed by eye: "called g , which" in the stripped HTML,
and a blockquote marker inside the topic-01 "heavily criticized" quotation.

topic-01: in unit=True; found in=NONE: believed intelligence consisted of one general factor, called g, which could be measured a
topic-01: in unit=True; found in=['OpenStax 7.4']: each person possesses at least eight intelligences
topic-01: in unit=False; found in=['OpenStax 7.4']: has been heavily criticized for lacking empirical evidence
topic-01: in unit=True; found in=['vosniadou2001 excerpt']: many dimensions of human intelligence other than the logical and linguistic skills that ar
topic-01: in unit=True; found in=['vosniadou2001 excerpt']: Schools must create the best environment for the development of children taking into consi
topic-01: in unit=True; found in=['rohrer2012 excerpt']: a thoughtful review of the data provides no support for style-based instruction
topic-01: in unit=True; found in=['OpenStax 7.5']: IQ stands for intelligence quotient and describes a score earned on a test designed to mea
topic-01: in unit=True; found in=['OpenStax 7.5']: the average (or mean) IQ score is 100
topic-01: in unit=True; found in=['OpenStax 7.5']: one standard deviation is 15 points
topic-01: in unit=True; found in=['OpenStax 7.5']: have sometimes been used as arguments in support of insidious purposes, such as the eugeni
topic-01: in unit=True; found in=['OpenStax 7.5']: only professionals trained in psychology can administer IQ tests, and the purchase of most
topic-01: in unit=True; found in=['OpenStax 7.5']: the degree to which any test can truly measure an individual's intelligence
topic-02: in unit=True; found in=['OpenStax 7.4']: Creativity is the ability to generate, create, or discover new ideas, solutions, and possi
topic-02: in unit=True; found in=['OpenStax 7.4']: allows an individual to arrive at unique, multiple solutions to a given problem
topic-02: in unit=True; found in=['OpenStax 7.4']: describes the ability to provide a correct or well-established answer or solution
topic-02: in unit=True; found in=['Seifert PDF']: unusual talents in a range of activities
topic-02: in unit=True; found in=['Seifert PDF']: learn more quickly and independently than most students their own age
topic-02: in unit=True; found in=['Seifert PDF']: are not necessarily awkward socially, less healthy, or narrow in their interests
topic-02: in unit=True; found in=['Seifert PDF']: in fact, quite the contrary
topic-02: in unit=True; found in=['Seifert PDF']: Without accommodation to their unusual level of skill or knowledge, students who are gifte

## Attributions that fail

- Thurstone / "primary mental abilities": 0 hits in OpenStax 7.4, 7.5 and the Seifert PDF.
  Cattell-Horn-Carroll IS in OpenStax 7.4 (general at the top, broad in the middle, narrow at the
  base), so that half of topic-01.mdx:63-69 is supported, though the bound excerpt does not record it.
- "Most working psychologists": OpenStax 7.4 calls CHC "the most comprehensive theory of intelligence
  to date"; it says nothing about how many psychologists hold it.
- Giftedness support: Seifert and Sutton, "Supporting students who are gifted and talented" (Chapter 4,
  from printed p. 71): "Supporting the gifted and talented usually involves a mixture of acceleration and
  enrichment of the usual curriculum"; "Either strategy works, but only up to a point". That passage
  has no "challenge and structure", no student choice in what is studied, and no "expectations kept high".
- The giftedness material is in Chapter 4 (Student diversity), not Chapter 5 or 9.
- Fluency, flexibility, originality, elaboration as creativity's parts: not in OpenStax 7.4, and not
  found as parts of creativity in the Seifert PDF.
- Professional restriction on IQ testing: OpenStax 7.5 states it next to the eugenics passage
  ("Today, only professionals..."). It does not say the misuse caused it.
- Classroom conditions for creativity (topic-02) carry no citation. The guide-required reading does treat
  them, in Chapter 9, "Creative thinking" (printed pp. 186-187). It supports open-ended questions, but says
  creativity seems to flourish when the person "is relatively unconcerned with what others think of the
  results". That pulls against the unit's fourth condition, real audiences.
