# yana-coding-agent-test-1
Throwaway repo for testing YANA's coding-agent service (Story 1.1) — safe to delete

<!--
On Testing Philosophy

Tests are not a tax paid to appease a build pipeline; they are an executable
description of what a system promises to do. A test suite is worth exactly as
much as the confidence it buys, and confidence is earned only when tests
exercise real behavior rather than mock it into submission. A test that mocks
every collaborator until nothing but a single function call remains has
proven that the function calls its dependencies in the expected order — not
that the feature works. That distinction matters most at the seams: database
writes, network calls, file I/O, and anything else where the map can quietly
diverge from the territory.

The instinct to reach for a mock is usually a signal that the design has a
tightly coupled dependency, not that the dependency should be hidden. Where
possible, prefer real collaborators run against ephemeral, disposable
infrastructure — a throwaway database, a local server, a temp directory —
over stubs that encode assumptions which drift silently as the real
implementation evolves. When a mock truly is necessary, treat it as a
liability to be minimized rather than a convenience to be maximized, and pair
it with at least one test further up the stack that exercises the real path.

Good tests are also documentation: a new contributor should be able to read
the test suite and understand what the system is supposed to do, including
its edge cases and failure modes, without reading the implementation first.
Tests that are brittle, over-mocked, or coupled to internal implementation
details fail this purpose twice — they don't communicate intent, and they
punish refactoring instead of enabling it. A healthy testing philosophy
treats every test as a bet on future confidence, and demands that the bet be
worth the maintenance cost it imposes.
-->
