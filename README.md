# yana-coding-agent-test-1
Throwaway repo for testing YANA's coding-agent service (Story 1.1) — safe to delete

<!--
Notes on software architecture tradeoffs

Every non-trivial architecture decision is a tradeoff, not a free win, and the
job of an engineer is to make the tradeoff explicit rather than pretend one
option dominates. A few recurring axes show up again and again:

Monolith vs. microservices. A monolith keeps deployment, debugging, and data
consistency simple because everything runs in one process with one
transactional boundary. Microservices buy independent deployability and the
ability to scale hot paths separately, but they pay for it with network
latency, partial-failure handling, distributed tracing, and versioned
contracts between services. Teams that adopt microservices before they have
the operational maturity (observability, on-call practices, service meshes)
often end up with "a monolith distributed over the network" — all the
coupling of a monolith with none of its simplicity.

Synchronous vs. asynchronous communication. Synchronous calls (REST, gRPC)
are easy to reason about and debug, but they couple the caller's latency and
availability to the callee's. Asynchronous messaging (queues, event streams)
decouples services in time and improves resilience to downstream slowness,
at the cost of eventual consistency, harder debugging (where did this event
go?), and the need for idempotent consumers and dead-letter handling.

Strong consistency vs. availability. CAP theorem tradeoffs are unavoidable in
distributed systems: choosing strict consistency (e.g., synchronous
replication, distributed transactions) sacrifices availability during
partitions, while choosing availability (eventual consistency) pushes
complexity onto the application, which must tolerate stale reads and
conflicting writes.

Build vs. buy / adopt a framework vs. write custom code. Frameworks and
managed services reduce time-to-market and offload undifferentiated heavy
lifting, but they introduce lock-in, opinionated constraints, and a ceiling
on how deeply you can optimize for your specific workload. Custom code is
maximally flexible but costs ongoing maintenance and slows the team down
early on.

None of these tradeoffs have a universally correct answer — the right choice
depends on team size, expected scale, failure tolerance, and how quickly
requirements are likely to change. The best architectures are usually the
ones that are cheapest to change later, because the tradeoff that looks right
today may look wrong in a year.
-->
