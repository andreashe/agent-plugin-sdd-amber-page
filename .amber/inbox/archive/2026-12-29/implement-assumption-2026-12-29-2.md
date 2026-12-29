---
source: implement
kind: note
---

# Assumptions made while writing the tests (site-32, site-33, site-F10)

- site-32, site-F10: `.design/Main.dc.html` still shows the former highlighted sentence. Decision: the tests
  compare against the design with the paragraph below the plain-language paragraph replaced by the text of
  copy-F10; the design file is not expected to change.
- site-33: "highlighted" is read as having its own colour or background, different from the paragraph above.
