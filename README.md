# yana-coding-agent-test-1
Throwaway repo for testing YANA's coding-agent service (Story 1.1) — safe to delete

<!--
Testing Philosophy

Tests exist to answer one question with confidence: does the system still do what
it is supposed to do? Everything else — coverage percentages, test counts, CI badges —
is a proxy for that question, not the goal itself. A suite that is green but tests
mocks instead of behavior gives false confidence, which is worse than no confidence
at all, because it actively discourages the manual verification that would have
caught the bug.

This repo's earlier history is a small case study in that idea. A "passing" test
script was temporarily broken on purpose (see the commit that made the test script
fail), then restored, specifically to prove that the pipeline actually notices
failures rather than rubber-stamping whatever is checked in. That exercise —
deliberately breaking a test to watch it fail before trusting it to catch real
regressions — is a cheap, high-value habit: if you cannot make a test fail for the
right reason, you don't actually know what it is testing.

A few principles follow from this:

1. Prefer real, network-free execution over mocking whenever the thing being tested
   is cheap to run for real. Mocks are appropriate at the boundary of the system
   (external APIs, paid services, non-deterministic clocks), not as a substitute for
   exercising your own code.
2. A test that cannot fail is not a test — it's decoration. Every test should have a
   known path to failure, and that path should be exercised at least once (either in
   review or via a temporary intentional break) before it is trusted.
3. Favor a small number of meaningful, fast tests over a large number of shallow
   ones. Speed matters because slow suites get skipped, and skipped suites provide
   zero information.
4. Test behavior and contracts, not implementation details. Tests that assert on
   internal structure instead of observable outcomes break during safe refactors and
   train engineers to ignore red CI.
5. Treat test code with the same rigor as production code: no dead assertions, no
   copy-pasted boilerplate nobody understands, no tests that exist only to bump a
   coverage number.

In short: the value of a test suite is not that it exists, but that it can be
trusted to tell you the truth — including the uncomfortable truth that something
broke. Anything that erodes that trust, including "helpful" mocks that hide real
failures, costs more than it saves.
-->
