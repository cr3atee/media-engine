# Current State

## Purpose

This document records the current implementation state of MediaEngine.

## Local refresh (2026-12-19)

Three products, six linked offers. GGSEL Duolingo and Spotify and FunPay
ExitLag refreshed; the other three prices remain saved observations.
Discovery prefers observations without a newer failure and still excludes
all linked identities. Spotify FunPay 57701112 was approved for comparison
but remains private: absent from the category and its title changed.
See `EPIC_25_LOCAL_RELEASE.md` for the latest verification.

## Source Verification Update (2026-12-08)

Replacement research found no unambiguous monthly Super key in the current
29-item GGSEL Duolingo category; annual/mixed-duration offers remain excluded.
Spotify FunPay `57701112` from Ibrosky33 is now staged privately at a verified
`157.35 RUB`, for Individual-month renewal on existing accounts. Full conditions
remain unknown; approval and later recheck are recorded above. Two other
cheap Spotify candidates have Egypt/account-access/VPN constraints and were not
staged. Private queue is now sixteen offers/six links/three products/six decisions,
ten pending. Intake replay skips the identity; public records remain unchanged,
three products/six offers. No source was retired, replaced or approved. Current
source links/evidence limits: `EPIC_25_LOCAL_RELEASE.md#replacement-shortlist-2026-12-08`.

A later exact-ID diagnosis and narrow URL recovery restored GGSEL Spotify:
its slug changed but stable ID/title/seller/category/currency did not. The price
merge now accepts only trusted canonical same-ID GGSEL slug/language changes,
retaining the saved URL, metadata, links and conditions. A real `250 RUB`
observation at `2026-12-08T04:55:41.413180Z` clears its public failure evidence;
the old failing FunPay quote remains marked. Three sources now have fresh
evidence across the separate runs, not a fully successful six-source batch.
ExitLag title drift remains blocked; original GGSEL Duolingo and FunPay Spotify
are missing from their current returned listings, not automatically replaced.
Current checks: `1048 passed, 66 skipped`, focused `79`, MyPy `588`, isolated
restored PostgreSQL `68/68`, Ruff/format. Public scope stays three products/six
links. No new seller, source metadata or condition approval occurred. The earlier
currency-only results below are historical for that increment.

GGSEL category currency parameter repaired after real HTTP 422 validation:
the API accepts ISO `USD`/`RUB`, not legacy `wmz`/`wmr`. Raw price normalization
and reviewed-source guards stay unchanged. Full tests `1031 passed, 66 skipped`,
MyPy `588`, focused GGSEL `30`, Ruff/format pass. November shortlist is not
approved: ExitLag candidate is now `459 RUB` against an observed original
seller at `449 RUB`, and Duolingo FunPay candidate is absent from 319 rows.
Original ExitLag title/URL changed; original GGSEL Duolingo is absent from its
29-item response. Two one-shot batches refreshed only 2/6 approved sources;
four failures retain saved prices/failure evidence, not fake successful refreshes.
Public scope remains three products/six links. No new seller, source metadata
or condition profile was approved. See `EPIC_25_LOCAL_RELEASE.md` for limits.
The preceding dates and prices below remain historical, not current guarantees.

## Current MVP Operation (2026-11-27)

The read-only candidate follow-up confirms three public products/six linked
offers and nine unchanged private pending proposals. Six of nine exact source
pages expose descriptions; three FunPay URLs return HTTP 404. Existing category
parsers now quote ExitLag GGSEL `103758568` at `539 RUB` and Duolingo FunPay
`82141660` at `30 RUB`; old discovery prices must not be presented as current.
Trial/family/restricted-key or unresolved-variant candidates are not proposed
as ordinary equivalents. An explicit question for adding the two shortlisted
sellers was sent; no approval is assumed and no decision, price, link or
availability state was changed. The current refresh launcher remains bounded
to its original six identities and must be kept consistent with any later
approved publication. Existing evidence/source/discovery regressions pass
`102 passed, 1 guarded PostgreSQL skip`; application code is unchanged.
Both retained local APIs return HTTP 200 readiness. Evidence and source links:
`docs/EPIC_25_CHEAPER_OFFER_DISCOVERY.md#candidate-recheck-2026-11-27`.

An independent runtime interruption during postflight was recovered: existing
PostgreSQL volume/container and both API processes restarted, without reseeding
or migration. The public signing key was lost with its previous process and is
now regenerated once and retained in Windows-user DPAPI storage outside Git;
existing public access tokens may need refresh/relogin, not a password reset.
Review uses its previous local-runner signing configuration. The six-offer
worker passed scope preflight and resumed at 1800 seconds with deferred first
execution. Readiness, three real public cards and post-recovery source/link/
product/decision/queue checks pass. The first postflight connection-refused
attempt is not presented as a passed check. Runtime logs, encrypted key and new
worker stop file are under `%LOCALAPPDATA%\MediaEngine\local-runtime`.

### Implementation Verification (2026-11-25)

Bounded cheaper-offer discovery is implemented for the same three monthly
subscription hubs, using existing parsers, shared source rules and the existing
selector. The real six-source pass selected ten candidates; nine were saved
unlinked only in the separate review DB, one was skipped for missing exact
category mapping. All original private rows and five public metadata/audit hash
collections are preserved. Public scope remains three products/six linked
offers. Private state is fifteen offers/six links/three products/six decisions,
with nine pending proposals and zero unqueued offers. No source was approved
or promoted; trial/family/new-account/invitation-link candidates are not
confirmed equivalents. Structured review evidence remains in the local report.
Discovery is opt-in one-shot, not part of the existing 30-minute refresh worker.

Latest quality: full Pytest `1028 passed, 66 skipped`, MyPy `588`, focused
source/discovery `90 passed, 1 skipped`, separate unskipped PostgreSQL test for
fresh sessions/replay/concurrency/rollback, Alembic head/check, restored backup,
Ruff/format and deployment `38/38` pass. Actual review desktop/mobile login,
all nine correct nearest-product IDs, safe destinations and session reopening
pass without catalog mutations or runtime/CSP errors; screenshots inspected.
See `docs/EPIC_25_CHEAPER_OFFER_DISCOVERY.md`. Older verification counts below
describe the preceding increments, not the current full-suite total.

The readiness follow-up is complete: the local catalog reports `200 / ok` with
PostgreSQL at head. Intentionally disabled administration is optional; enabled
administration without a key, unavailable infrastructure, behind migrations and
missing required repositories remain `503 / not_ready`. Both readiness routes
declare the sanitized 503 schema and use `no-store`; admin authentication and
liveness are unchanged. The real healthy and intentionally unreachable-loopback
cases pass with the existing checker exiting 0/1 respectively. Only the catalog
API was restarted with its previous configuration/secret; review and worker
continued running. No database mutations, migrations or new dependencies were
needed by this fix.

Current quality: focused readiness `16`, full Pytest `987 passed, 65 skipped`,
MyPy `583`, changed-file Ruff/format, deployment `38/38`, UI renderer `25/25`
and activation form `29/29` pass. Post-restart browser smoke passes `17` checks
on the actual three-product/six-offer catalog, with no runtime/CSP errors or
application mutations. The earlier full browser run below remains historical.
Details: `docs/EPIC_25_LOCAL_RELEASE.md#readiness-correction-2026-11-25`.

Public offers now expose `price_observed_at` and `source_failed_at` from exact
tenant-owned quote/source evidence. Working catalog and preview share one
renderer and existing style tokens: individual observation time, unknown-time
fallback, saved-price warning and partial-comparison warning. A newer observation
or successful source run suppresses old failures. No raw diagnostics or private
source IDs are exposed; pricing/matching/persistence behavior is unchanged.
The actual API first verified six timestamped quotes and one Spotify FunPay
failure. A subsequent periodic execution recovered the same approved
`79355854` at `161.46 RUB` (`2026-11-25T09:02:49.870579Z`) with no public failure
timestamp, confirming automatic recovery without replacing the seller.
Five metadata/audit hash collections remain unchanged. The catalog
server was updated with its existing signing secret/configuration; the review
server and periodic worker were not restarted.

Read-side increment checks: new Python tests `15`, UI renderer `25/25`,
PostgreSQL `65/65`,
full Pytest `971 passed, 65 skipped`, MyPy `582`, real browser `160/160`, focused
Ruff/format and Alembic check pass. Screenshots were inspected; the first browser
run hit the existing animation timeout, then an unchanged rerun passed. The
local readiness response's earlier `not_ready`/HTTP 200 inconsistency was
resolved separately as recorded above, not treated as production certification.

### Initial Refresh Increment

These initial-batch counts/prices precede the later periodic recovery above.

The exact three-product/six-offer local catalog now has a separately launched
30-minute price-refresh process using the existing Scheduler, marketplace
application runner and PostgreSQL repositories. Only the six approved source
IDs can update; prices/history commit atomically without replacing reviewed
metadata, links or activation profiles. The source fetch is outside the DB
transaction; offer-row locks preserve concurrent review/unlink operations.
There are no new dependencies, migrations, products or AI/Telegram calls.

The first live batch refreshed `6/6`; today's batch refreshed `5/6`. Approved
FunPay Spotify `79355854` is absent from the current retrieved category listing,
so its last successful `164.87 RUB` quote is retained, not falsely refreshed.
GGSEL Spotify is `250`, ExitLag `599/754.58`, Duolingo `50/100 RUB`. The target
has `3 products / 6 offers / 11 snapshots / 6 source observations`; five
metadata/audit checksum collections remain unchanged. The original review
database and untracked `tmp/` were not changed.

Full Pytest `956 passed, 65 skipped`, MyPy `581` files, focused Ruff/format,
isolated PostgreSQL `59/59`, Alembic `0028` current/check and retained-catalog
browser `151/151` pass. Desktop/mobile/history screenshots were inspected.
The existing browser animation wait timed out once; an unchanged rerun passed.
The new launcher's double-stop issue was fixed with a regression test.

HTTP pacing, no retries, host allowlisting, per-host 403/429 cooldown and
Retry-After support bound source traffic. Cooldown is process-local; this is
not reboot-autostart or production deployment. Browser Refresh still rereads
saved data. Per-offer evidence is now visible; the previously missing Spotify
source recovered under its original ID. Product update time does not prove
every source fresh.
See `docs/EPIC_25_PRICE_REFRESH.md` for operation and verification evidence.

## MVP Publication Evidence (2026-11-24)

The latest explicitly approved addition is Duolingo FunPay `82381719` at
`100 RUB`, delivering an invitation link, not a verified activation key.
It is published beside saved GGSEL `50 RUB` with a `50 RUB` price-only
difference. All three selected products now have GGSEL/FunPay pairs: three
products and six offers. Source is `6 offers / 6 links / 6 decisions /
0 pending`; target is `6 offers / 6 links / 3 products`. Both backups were
restored before a zero-product/one-link rehearsal. Real reviewer API and release
replay pass from a fresh process; eight original-table row-hash checks pass.
Real-catalog browser acceptance is `151/151`, full Pytest `913 passed, 65
skipped`, MyPy `577` files and Node syntax pass. Screenshots were inspected.
Duolingo samples with month/year contradictions were not added; the approved
offer's original invitation-link title remains visible beside the original
GGSEL key title. Full equivalence and net profit are not claimed. Existing
Spotify prices remain `164.33/250 RUB`, ExitLag `599/754.58 RUB`; no GGSEL
refresh, Playerok coverage or automated local polling is claimed by this step.
No application/schema/style changes were needed. Current details and audit IDs:
`docs/EPIC_25_FIRST_MARKETPLACE_COMPARISON.md#third-approved-pair-duolingo-2026-11-24`.

The first version remains web-only: local-agent/customer self-hosting and
marketplace-cookie import are deferred. After explicit approval of the exact
FunPay offer, ExitLag now has a real two-source comparison in the published
local web catalog: GGSEL `5077855` saved at `599.00 RUB` and freshly checked
FunPay `19847269` at `754.58 RUB`, difference `155.58 RUB`, status `price_only`.
At that first-pair publication, source review was `4 offers / 4 links /
4 decisions / 0 pending`, target was `4 offers / 4 links / 3 products`.
Both backups were restored into isolated rehearsal databases; exact review and
fresh-process release replay passed, along with six original-data checksum
checks. Existing business services were reused without code/schema changes.
GGSEL's live category refresh returned 429, so its price is not claimed newly
refreshed. Full Pytest still passes `913` with `65` guarded skips; MyPy `577`
files, Node syntax and real-catalog browser acceptance `134/134` pass. Desktop
and mobile screenshots were inspected. See
`docs/EPIC_25_FIRST_MARKETPLACE_COMPARISON.md`.

The user accepts the selected three products and does not want exhaustive
activation/seller checks to block the first version. Public linked-product
reads now use an explicit unknown-condition price-comparison allowance. They
return a marked `price_only` minimum and Decimal spread rather than asserting
complete equivalence or net profit. The working UI/preview retain the existing
styling and show a short notice. Known conflicting profiles and mixed currencies
still block a common minimum. Default strict comparison, grouping, canonical
approval and tenant/storage semantics are unchanged. Unknown profiles are not
filled in, and no unapproved FunPay offer is published. Seller questions from the
audit below are optional research, not a required next step for the user.
The earlier price-only code increment passed full Pytest `913 passed, 65
skipped`, MyPy `577` files, focused Ruff/format, PostgreSQL `21/21` and browser
`133/133`. Those extra browser cases used an isolated synthetic fixture app.
That code change introduced no migration/dependency/source-data changes; the
later explicitly approved real data publication is recorded above.

## Source Audit Before Scope Simplification (2026-11-24)

The existing live verifiers confirm access to all three GGSEL and FunPay launch
sources. A new read-only research collector captured nine known detail pages
through the existing fetchers without creating offers, profiles or decisions.
Actual source evidence identifies account-access Egypt-region Spotify on GGSEL,
trial/family/gift-link alternatives on FunPay, and restrictive ExitLag account,
region and code-use terms. None establishes a complete equivalent launch pair.
Active-subscription/trial eligibility, IP history, subnational restrictions and
use-VPN versus activation-VPN are concrete current modelling limits, not facts
to drop into an otherwise comparable profile. Keep such profiles unknown.
See `docs/EPIC_25_ACTIVATION_SOURCE_EVIDENCE.md` for the exact seller questions.
Focused tests `12`, full Pytest `903 passed, 65 skipped`, MyPy `577` files and
changed-file Ruff/format pass. No application/schema/UI/dependency changes or
new database/browser verification are claimed by this research step.

## Activation Review Increment (2026-11-22)

EPIC 25 now includes structured human activation-condition review in the
existing cabinet: tenant-authorized reads/writes, complete explicit facts,
source/revision guarded condition-only updates, atomic audit, safe replay and
an explicit reset to unknown. Migration `0028` protects the new action kind
against UPDATE/DELETE; existing audit kinds are not retroactively redesigned.
No real offer conditions or human canonical decisions were changed. The two
local databases retain exact offer/product/decision/audit checksums and the
published catalog remains three GGSEL offers. Full Pytest `891 passed, 65
skipped`, MyPy `575`, focused Ruff/format, isolated PostgreSQL `20/20`, form
browser `23/23`, offline form `29` and catalog browser `127/127` pass.
Source evidence collection, condition-aware promotion and the public variant
picker remain open. See `docs/EPIC_25_ACTIVATION_REVIEW.md`; older dated results
below are historical, not an assertion that review entry is still absent.

## Status

Foundation is complete.

The current implementation includes the first marketplace processing path,
async memory and PostgreSQL repositories, deterministic matching/comparison,
repository-backed price history, transaction-bounded application execution,
durable post-commit event scoring, and Scheduler orchestration.

Curated canonical offer links are now protected end to end: the tenant-scoped
application service drives comparator grouping, while PostgreSQL revision
`0015_tenant_canonical_links` prevents cross-tenant links at the schema
boundary. Isolated PostgreSQL 17 verification passed `15/15` checks, including
fresh-session persistence, rollback, and preserved link-clearing behavior when
a canonical product is deleted.

The canonical review foundation now persists immutable `confirmed` and
`rejected` pair decisions through memory or PostgreSQL repositories. Confirmed
decisions and offer links commit atomically; rejected decisions do not mutate
offers. PostgreSQL revision `0016_canonical_offer_decisions` and its isolated
`20/20` verifier cover idempotency, tenant isolation, rollback, concurrency,
and fresh-session persistence. A tenant-authorized seller API now lists only
unchanged-threshold `REVIEW` candidates and delegates idempotent confirm/reject
commands to that service. Its isolated PostgreSQL API verifier passes `12/12`.

Canonical aliases are now active matching inputs. `MatchingService` evaluates a
product's name and curated non-empty aliases, retains the strongest score, and
preserves the existing thresholds and candidate-order tie-break. Saved real
payload evidence remains `0 AUTO_MATCH / 0 REVIEW` because no aliases or product
identity are inferred from source titles.

EPIC 12 is live-verified and complete against PostgreSQL 17.10.
EPIC 13 is verified and complete: deterministic price-drop events persist
atomically, are scored through durable claims, and produce persistent immutable
content attempts plus idempotent channel-independent publication intents. The
complete lifecycle passed 83 named checks on PostgreSQL 17.10.
EPIC 14 Task 2 is implemented: Telegram publication claims are channel-scoped,
delivery orchestration is durable, dry-run is read-only, Scheduler delegation is
available, and live Telegram sending remains disabled by default.
EPIC 14 PostgreSQL verification passed `39/39`; guarded live Telegram test-chat
verification was not performed.
EPIC 15 Task 1 is implemented and verified: authenticated read-only administration
routes expose durable events, generated content, publications, and related state
through dedicated query contracts without changing lifecycle behavior.
EPIC 15 Task 2 is implemented and verified: guarded content review and
publication commands persist immutable `admin_actions` records atomically with
state changes, and isolated PostgreSQL 17.10 verification passed `26/26` checks
at revision `0009_admin_actions`.
EPIC 15 Task 3 is implemented and verified: dashboard summary, protected
OpenAPI/Swagger/ReDoc, expanded sanitized readiness, final PostgreSQL admin API
verification, and compatibility verifiers passed against isolated PostgreSQL 17.
EPIC 15 is functionally complete for the internal administration API boundary.
EPIC 16 Task 1 tenant identity foundation is implemented and verified against
isolated PostgreSQL 17.10: domain contracts, tenant-aware repository primitives,
deterministic legacy tenant ownership, event identity v2 tenant inputs, and
migration `0010_tenant_identity_foundation` are present. The live tenant
isolation verifier passed `37/37` checks.
EPIC 16 Task 2 authentication and authorization boundary is implemented and
verified against isolated PostgreSQL 17.10: login, refresh, logout, password
reset request/completion, `/api/v1/me`, tenant context lookup, durable sessions,
hashed tokens, centralized permissions, and `AuthorizationService` are present.
The live auth verifier passed `14/14` checks at migration
`0011_auth_boundary`.
EPIC 16 Task 3 seller workflow scoping is implemented and live-verified:
existing event, generated-content, publication, dashboard, content-review, and
publication-operation workflows now have tenant-scoped seller routes and
tenant-aware audit attribution.
EPIC 16 Task 4 final isolation readiness is complete: tenant isolation,
authentication, seller workflow, Alembic lifecycle, full Pytest, MyPy, and
focused Ruff/format verification passed against isolated PostgreSQL 17.10.
EPIC 17 Task 1 marketplace integration foundation is implemented and
live-verified: tenant-owned integration metadata, repository contracts,
memory/PostgreSQL persistence, provider wiring, and migration
`0012_marketplace_integrations` are present. No live credentials are stored yet.
EPIC 17 Task 2 credential metadata and redaction boundary is implemented and
live-verified: opaque credential references, redacted safe DTOs, audit-safe
rotation intent, memory/PostgreSQL credential-reference updates, and migration
`0013_marketplace_credentials` are present. No live marketplace credential is
stored or used yet.
EPIC 17 Task 3 seller integration API is implemented and live-verified:
tenant-scoped routes allow authorized seller users to list, read, create,
update, disable, and rotate credential references for marketplace integrations
without exposing raw credential material.
EPIC 17 Task 4 Scheduler integration selection is implemented and
live-verified: enabled tenant-owned marketplace integrations are selected,
inactive tenants are excluded, and Scheduler delegates to the selection service.
EPIC 17 is functionally complete.
Scheduler multi-node lease primitives are implemented: Scheduler can optionally
acquire infrastructure leases before job execution, memory lease behavior is
covered by focused tests, and PostgreSQL lease persistence is prepared by
migration `0014_scheduler_leases`.
Scheduler factory helpers are implemented for memory and PostgreSQL lease
configuration from `SchedulerSettings`.
The first isolated PostgreSQL 17 Scheduler lease verification passed `11/11`
checks; Alembic current/check, downgrade/upgrade, and offline SQL generation
passed at revision `0014_scheduler_leases`.
EPIC 18 marketplace data reliability has live proof for FunPay listing access:
`FunPayFetcher` follows marketplace redirects through the shared `HttpClient`,
and the saved real listing response produces one snapshot-ready `ParsedOffer`.
Playerok now has live GraphQL item-list proof: the public `items` operation
returns real offers and `PlayerokPipeline` converts them into `ParsedOffer`
objects. Because the GraphQL item-list response omits currency while the
Playerok frontend bundle formats the same item price values as RUB, the
Playerok normalizer applies a documented source-backed `RUB` fallback and the
readiness verifier reports snapshot-ready offers.
The strict saved-payload drift guard now verifies GGSEL, Playerok, and FunPay
with non-zero exit behavior and confirms all three sources are currently
snapshot-ready from saved real payloads.
The repeatable core release gate now composes saved-payload contracts,
repository-backed public UI verification, PostgreSQL public reads, and durable
polling history. Its final isolated PostgreSQL 17.10 run passed all `4/4`
stages, including `63/63` public UI and `25/25` polling-history checks. Full
Pytest passes `477` tests with `58` expected skips and MyPy checks `424` source
files. This establishes backend core release-candidate status without claiming
unverified cross-marketplace product identity or unattended public launch
readiness.
Runtime bootstrap factories now expose memory/PostgreSQL repository scopes and
Scheduler construction as a single reusable composition boundary for future
process entrypoints.
`RuntimeProcess` now provides a thin lifecycle boundary for registering existing
jobs, executing bounded jobs, starting/stopping Scheduler execution, and reading
status/statistics.
`scripts/run_mediaengine_worker.py` now provides the first worker command for
enabled marketplace integration execution in one-shot or periodic Scheduler mode.
Scheduler jobs retain their last successful result, and `RuntimeMonitor` can
summarize enabled marketplace integration polling batches for safe operational
diagnostics.
The core readiness review is recorded in `docs/CORE_READINESS_REVIEW.md`:
MediaEngine is ready as a reusable backend core, while public production launch
still requires production polling monitoring, secret retrieval, production AI
wiring, and guarded live Telegram verification. Guarded public-source polling
itself is now verified against isolated PostgreSQL.

## Active Capabilities

- GGSEL catalog HTML can be fetched through the shared HTTP client.
- GGSEL raw product objects can be extracted from embedded payloads.
- FunPay listing HTML can be fetched through the shared HTTP client with
  marketplace-local redirect handling.
- FunPay public offer anchors can be extracted and normalized into
  snapshot-ready `ParsedOffer` objects from a real captured listing response.
- Playerok public GraphQL `items` responses can be fetched and normalized into
  real snapshot-ready `ParsedOffer` objects with id, title, price, RUB currency,
  URL, and seller data.
- `scripts/verify_marketplace_payload_contracts.py` fails fast if any supported
  saved marketplace payload no longer produces ready, snapshot-compatible data.
- Raw marketplace offers are represented by `RawMarketplaceOffer`.
- Raw offers can be normalized into `ParsedOffer`.
- Parsed offers can be persisted through `RepositoryProvider.offers`.
- Canonical products are represented by `CanonicalProduct`.
- Product titles can be normalized, tokenized, filtered by stop words, and expanded through aliases.
- Similarity scores can be calculated deterministically.
- Similarity scores can be classified into `AUTO_MATCH`, `REVIEW`, or `NO_MATCH`.
- `MatchingService` can select the best canonical product candidate for a parsed offer.
- Repository contracts exist for canonical products, offers, and price history.
- Async in-memory and PostgreSQL repository implementations exist.
- `MarketplacePipeline` persists parsed offers and price snapshots through
  `RepositoryProvider`.
- Price-change detection reads the latest persisted snapshot before storing and
  evaluating the current snapshot.
- `MarketplaceApplicationRunner` keeps HTTP/normalization before the database
  transaction and returns after the durable ingestion commit.
- One PostgreSQL repository scope shares one `AsyncSession` across all
  repositories and owns commit/rollback.
- Database constraints protect stable offer identity, exact snapshot identity,
  and canonical-product references.
- Active persistence timestamps are timezone-aware UTC values.
- Scheduler can retry and report a PostgreSQL-backed application run without
  owning business logic or database lifecycle.
- Memory and PostgreSQL providers expose `MarketEventRepository` in the same
  repository container as offers and price history.
- `PriceDropMarketEventBuilder` creates immutable Decimal-safe events from the
  active detector and exact snapshot identities.
- `MarketplaceApplicationRunner` reports durable event candidates, created and
  existing outcomes, event IDs, scored events, and post-commit errors.
- Live PostgreSQL ingestion verification confirms atomic commit/rollback,
  deterministic identity, replay suppression, marketplace isolation, and durable
  event retention across the ingestion/application boundary.
- `EventProcessingService` claims bounded batches, closes the claim transaction
  before scoring, and persists guarded success/failure in follow-up transactions.
- Active leases block competing workers; expired claims are recovered explicitly
  and idempotently according to the durable attempt budget.
- Transient scoring failures retry with bounded exponential backoff; invalid
  inputs and exhausted attempts reach explicit terminal states.
- Scheduler scoring and recovery jobs delegate only to the application service.
- A 14-check live isolated PostgreSQL verification confirms fresh-session
  durability, concurrency, rollback safety, retry/recovery, stale-token rejection,
  terminal failure, and Scheduler delegation.
- Memory and PostgreSQL providers expose generated-content and publication
  repositories through the same transaction scope as other persistence
  boundaries.
- `ContentGenerationProcessingService` claims immutable attempts in short
  transactions, runs AI/content generation without an open database scope, and
  persists guarded success or sanitized retryable failure.
- Successful generated content and its publication intent commit atomically when
  an explicit channel-independent target is configured.
- Expired content claims are abandoned; expired publication claims become
  protected ambiguous outcomes and are not automatically retried.
- Scheduler jobs delegate pending content generation and stale
  content/publication recovery to application services only.
- `PublicationRepository.claim_pending()` supports generic channel filtering and
  an attempt budget for delivery workers.
- `PublicationDeliveryService` claims one Telegram publication at a time, loads
  durable generated content and event data, formats a plain-text message, calls
  the delivery adapter outside repository scopes, and persists success,
  retryable failure, permanent failure, or ambiguous outcome in guarded
  completion scopes.
- Read-only dry-run can render and validate one explicit publication without
  creating a claim, incrementing attempts, changing retry state, or calling
  Telegram.
- `PendingPublicationDeliveryJob` delegates bounded publication delivery to the
  service and contains no repository, formatting, adapter, or retry logic.
- The guarded live Telegram verifier exits safely without network calls unless
  all explicit live-test flags, the exact test-chat confirmation, an allowlisted
  destination, a bot token, and an isolated `EPIC14_DATABASE_URL` are supplied.
- Revision `0008_content_publications` upgrades, downgrades to `0007`, re-applies,
  and matches SQLAlchemy metadata.
- An 18-check live isolated PostgreSQL verification confirms committed claims,
  transaction-free AI, retry, concurrency, rollback, fresh-session durability,
  idempotency, ambiguous-state protection, and Scheduler delegation.
- `app/analytics/price_change.py` is the sole detector; inactive duplicate
  detector/event modules were removed without changing calculation behavior.
- The unreferenced direct `MarketplacePipeline.process_after_commit()` helper was
  removed; production content has one durable claim-based processing path.
- Final verification confirms restart-safe ingestion, scoring, content, and
  publication-intent stages with fresh repositories and services.
- `/api/v1/admin` provides authenticated event, content, and publication list,
  detail, and related-resource reads with typed filters and sorting.
- Stable API errors and request correlation IDs are returned consistently;
  API-key comparison is constant-time and unsafe configurations fail closed.
- Event payloads are explicitly versioned, generated content remains plain text,
  publication destinations are hashed, and claim tokens/secrets are not exposed.
- List APIs use signed, filter-bound timestamp/UUID keyset cursors.
- Liveness is process-only; readiness performs a sanitized database probe and no
  Telegram call.
- EPIC 15 Task 1 passed 27 focused tests and 28 isolated PostgreSQL checks;
  full Pytest passed 291 tests with 54 expected skips.
- EPIC 15 Task 2 passed 26 isolated PostgreSQL admin-mutation checks, focused
  Task 2/repository contract tests, full Pytest, Ruff, Ruff format, MyPy, and
  Alembic upgrade/check/downgrade/offline SQL verification.
- `/api/v1/admin/dashboard/summary` returns bounded operational counters through
  a dedicated dashboard query repository.
- `/openapi.json`, `/docs`, and `/redoc` are protected by admin authentication
  when enabled.
- Readiness checks PostgreSQL connectivity and Alembic head without exposing
  secrets or contacting Telegram.
- EPIC 15 final verification passed: Task3 `23/23`, Task1 `29/29`, Task2
  `26/26`, EPIC14 compatibility `39/39`, full Pytest `304 passed, 58 skipped`,
  full MyPy `274` source files, Ruff, Ruff format, and Alembic lifecycle.
- EPIC 16 Task 1 adds `User`, `Tenant`, and `Membership` domain contracts,
  tenant-aware offer, canonical-product, and price-history repository
  primitives, deterministic legacy tenant backfill, tenant-scoped uniqueness and
  lookup indexes, and tenant-aware event identity v2 support.
- EPIC 16 Task 1 verification passed: live PostgreSQL tenant isolation
  `37/37`, focused tests `70 passed`, full Pytest `307 passed, 58 skipped`,
  full MyPy `288` source files, Ruff and Ruff format for touched files,
  Alembic current/check, clean downgrade to `0009_admin_actions`, upgrade back
  to head, and offline SQL generation through `0010_tenant_identity_foundation`.
- EPIC 16 Task 2 adds seller authentication and authorization primitives:
  durable password credentials, durable refresh sessions, hashed reset tokens,
  short-lived signed access tokens, `AuthenticatedPrincipal`, `TenantContext`,
  `Permission`, and centralized `AuthorizationService`.
- Seller auth routes are available for login, refresh, logout, password reset
  request/completion, `/api/v1/me`, and
  `/api/v1/tenants/{tenant_id}/context`.
- EPIC 16 Task 2 verification passed: live PostgreSQL auth boundary `14/14`,
  focused auth/API tests, full Pytest `313 passed, 58 skipped`, full MyPy `302`
  source files, Ruff, Ruff format, Alembic current/check at
  `0011_auth_boundary`, downgrade to `0010_tenant_identity_foundation`, upgrade
  back to head, and offline SQL generation through head.
- Tenant-scoped seller workflow routes exist under `/api/v1/tenants/{tenant_id}`
  for events, generated content, publications, dashboard summary,
  content-review commands, and publication-operation commands.
- Seller workflow routes require bearer authentication, resolve tenant
  membership through `AuthorizationService`, and enforce centralized
  permissions before executing read or command services.
- Seller commands carry tenant/user actor context into `AdminMutationService`;
  `admin_actions` idempotency and request fingerprints are tenant-scoped.
- `MarketplaceApplicationRunner` propagates configured tenant ownership from
  ingestion into `ParsedOffer`, `PriceSnapshot`, and durable market-event
  identity.
- EPIC 16 Task 3 offline verification passed: focused seller/admin/auth tests
  `44 passed, 1 skipped`, focused runner/seller tests `16 passed`, full Pytest
  `318 passed, 58 skipped`, full MyPy `305` source files, Ruff, Ruff format,
  and Alembic offline `upgrade head --sql`.
- EPIC 16 Task 4 final isolation verification passed against isolated
  PostgreSQL 17.10 database `epic16_task4_verify`: tenant isolation `37/37`,
  auth boundary `14/14`, seller workflows `20/20`, focused EPIC16 tests
  `48 passed, 1 skipped`, full Pytest `318 passed, 58 skipped`, full MyPy `305`
  source files, Alembic lifecycle, and focused Ruff/format checks.
- Tenant-owned marketplace integrations can be represented, persisted, listed
  per tenant, selected for enabled active runs, and verified across memory and
  PostgreSQL repositories.
- EPIC 17 Task 1 verification passed: live PostgreSQL integration verifier
  `12/12`, focused marketplace integration tests `7 passed`, focused repository
  tests `27 passed`, full Pytest `325 passed, 58 skipped`, full MyPy `312`
  source files, Alembic lifecycle through `0012_marketplace_integrations`, and
  focused Ruff/format checks.
- Marketplace integration credential references can be persisted as opaque
  metadata and updated through optimistic-version guarded repository methods.
- Credential update responses use redacted safe DTOs; audit metadata records a
  constant redaction marker instead of the raw reference.
- EPIC 17 Task 2 verification passed: live PostgreSQL integration verifier
  `18/18`, focused marketplace integration repository tests `11 passed`, full
  Pytest `329 passed, 58 skipped`, full MyPy `326` source files, Alembic
  lifecycle through `0013_marketplace_credentials`, and focused Ruff/format
  checks.
- Tenant-scoped seller marketplace integration routes exist under
  `/api/v1/tenants/{tenant_id}/marketplace-integrations`.
- Seller integration reads use `INTEGRATIONS_READ`; create/update/disable and
  credential rotation use `INTEGRATION_MANAGE`.
- Seller integration API responses expose only redacted credential metadata and
  stable sanitized errors.
- EPIC 17 Task 3 verification passed: live PostgreSQL seller integration API
  verifier `16/16`, focused API/repository tests `16 passed`, full Pytest
  `334 passed, 58 skipped`, full MyPy `331` source files, Alembic lifecycle
  through `0013_marketplace_credentials`, and focused Ruff/format checks.
- EPIC 17 Task 4 adds `MarketplaceIntegrationExecutionService` and
  `EnabledMarketplaceIntegrationsJob` for orchestration-only execution of
  enabled tenant-owned integrations.
- EPIC 17 Task 4 offline verification passed: focused execution tests
  `2 passed`; live PostgreSQL Scheduler integration selection verifier passed
  `10/10`.
- EPIC 17 final verification passed: integration persistence/credential boundary
  `18/18`, seller integration API `16/16`, Scheduler integration selection
  `10/10`, focused tests `18 passed`, full Pytest `336 passed, 58 skipped`,
  full MyPy `335` source files, Ruff, Ruff format, demo execution, Alembic
  current/check, downgrade/upgrade, and offline Alembic SQL generation.
- Scheduler can optionally use `SchedulerLeaseRepository` to prevent same-job
  overlap across multiple scheduler nodes without changing job implementations.
- Memory scheduler leases are implemented and PostgreSQL scheduler lease
  persistence is prepared by `0014_scheduler_leases`.
- Scheduler factory helpers refuse unsafe lease-enabled construction without an
  explicit lease repository and can create PostgreSQL-backed Scheduler instances
  from an async session factory.
- Scheduler lease verification passed: PostgreSQL `11/11`, focused tests
  `8 passed`, full Pytest `359 passed, 58 skipped`, full MyPy `344` source
  files, and focused Ruff/format checks.
- Runtime component factories can now create memory or PostgreSQL runtime
  wiring with one repository scope factory and one Scheduler instance.
- `RuntimeProcess` can register existing `BaseJob` objects with interval,
  enabled, retry, delay, and timeout settings while keeping business work inside
  the jobs and services.
- The worker command can create default PostgreSQL runtime components, create
  supported marketplace runner factories, register enabled integration
  execution, execute once, or run periodically.
- Runtime polling diagnostics can report selected, executed, skipped
  and failed integrations, per-marketplace run counts, snapshot counts, price
  changes, event counts, and sanitized error details from the existing
  execution result. Latest success/failure metadata is durable on each
  integration, and ordinary source failures no longer stop later integrations.
- Market Terminal integration planning is documented: MediaEngine remains the
  backend core, while Market Terminal is the public visual product shell.
- EPIC 19 has started with public consumer DTOs for product cards, product
  details, offer summaries, comparison results, price-history points, latest
  price changes, categories, and bounded query parameters.
- EPIC 19 Task 2 adds SQLAlchemy-independent public query contracts and
  immutable read projections for product discovery, offers, comparisons, price
  history, price changes, and categories. No public consumer read routes or
  frontend integration are implemented yet.
- EPIC 19 Task 3 adds `PublicProductReadService`, a thin application service
  over the public product query contract for product card/detail projections.
- EPIC 19 Task 4 adds `PublicComparisonReadService`, a thin application service
  over the public comparison query contract for comparison projections without
  duplicating comparator behavior.
- EPIC 19 Task 5 adds `PublicPriceHistoryReadService`, a thin application
  service over the public price-history query contract for bounded chart points.
- EPIC 19 Task 6 adds read-only `/api/v1/public` routes for products, product
  details, offers, comparisons, price history, price changes, and categories.
  Routes use explicit public DTOs, require no seller/admin authentication, and
  fail safely until a public read provider is wired.
- EPIC 19 Task 7 adds a repository-backed public read adapter over the existing
  `RepositoryProvider`, projecting product cards, offers, comparison results,
  price-history points, latest eligible price changes, and categories without
  mutating lifecycle state.
- EPIC 19 Task 8 verifies saved GGSEL, Playerok, and FunPay marketplace payloads
  through the public DTO/route layer: product cards, product details, offer
  summaries, comparison results, and price-history points are populated from
  real saved offers.
- EPIC 19 Task 9 wires default FastAPI public reads to a PostgreSQL-backed
  repository scope using the existing `RepositoryProvider` and
  repository-backed public adapter; explicit unavailable-provider composition is
  still testable.
- EPIC 19 Task 29 established default PostgreSQL composition end to end. The
  current verifier now passes `69/69` checks for migrated schema, persisted
  saved-marketplace examples, terminal delivery, cursor-paginated public
  products, offers, comparisons, price history, marketplace filters, and
  fresh-pool restart reads.
- EPIC 19 Task 30 localizes the embedded consumer shell into Russian, including
  dynamic loading, empty, failure, comparison, count, date, and accessibility
  copy without changing public API or marketplace data.
- EPIC 19 Task 31 adds a loopback-only local preview command backed by saved
  real GGSEL, Playerok, and FunPay payloads. It requires neither PostgreSQL nor
  mock product data and includes a non-blocking verification mode.
- EPIC 19 Task 32 adds deterministic cross-marketplace readiness evidence. All
  `81` saved real offers produce `1,280` cross-source title pairs, with `0`
  `AUTO_MATCH`, `0` `REVIEW`, and a highest similarity of `0.294` under the
  unchanged matching rules.
- EPIC 19 Task 33 verifies category-scoped Playerok collection through the
  existing public GraphQL operation. A live Minecraft Keys request reports
  `208` source offers and produces `20/20` snapshot-ready first-page offers;
  default unfiltered fetch behavior remains unchanged.
- EPIC 19 Task 34 verifies aligned real Minecraft key categories through all
  three existing adapters: GGSEL `60/60`, Playerok `20/20` from `209` source
  offers, and FunPay `1,313/1,313` parsed/snapshot-ready. Existing matching
  classifies all `106,240` cross-source pairs as `NO_MATCH`, with a highest
  similarity of `0.714`, so exact canonical links still require review.
- EPIC 19 Task 35 adds the internal positive-link boundary for that review:
  `CanonicalOfferLinkService` persists idempotent same-tenant links and fails
  closed on missing, cross-tenant, or already-linked records. Comparator
  grouping honors valid persisted links and retains existing matching only as a
  same-tenant fallback for unlinked offers.
- EPIC 19 Tasks 36-38 add database-enforced same-tenant links, immutable
  confirm/reject evidence, and a tenant-authorized seller review API without
  changing matching thresholds.
- EPIC 19 Task 39 enables curated canonical aliases as deterministic candidate
  input; aliases are not inferred from marketplace titles.
- EPIC 19 Task 40 exposes stable read-only canonical-product proposals for
  unresolved `NO_MATCH` offers. The projection uses source facts only and does
  not create products, aliases, or offer links.
- EPIC 19 Task 41 adds explicit atomic proposal confirmation. The command
  revalidates current `NO_MATCH` status, creates a source-named product with the
  stable proposal ID, links only that source offer, and persists immutable
  evidence in one transaction.
- EPIC 19 Task 42 adds evidence-backed existing-product resolution for current
  `NO_MATCH` proposals. The command accepts only the proposal's displayed
  nearest product, creates no duplicate catalog row, and shares the same
  offer-level concurrency boundary as product creation and normal review.
- EPIC 19 Task 43 provides a separate authenticated `/terminal/review`
  workspace over the existing seller auth, tenant context, review queue,
  proposal queue, and idempotent commands. Browser tokens remain memory-only;
  matching and catalog policy stay in backend services.
- EPIC 19 Task 44 connects that workspace to all saved real marketplace
  payloads through an opt-in memory-only preview. The verified dataset contains
  `60` GGSEL, `20` Playerok, and `1` FunPay offer; with no invented catalog
  identities, it correctly produces zero review candidates and `81` product
  proposals.
- EPIC 19 Task 45 verifies the same dataset through a clean isolated PostgreSQL
  runtime. Offer ingest is tenant-scoped, replay-safe, rollback-atomic, and
  stable after a fresh-engine restart; the seller API reproduces all `81`
  proposals while leaving products, links, and decisions empty.
- EPIC 19 Task 46 adds complete live review evidence for all three source
  pairings. The latest run evaluates `114,640` aligned pairs and exposes full
  source context, while preserving `NO_MATCH` for every pair and persisting no
  human decision.
- EPIC 20 Task 1 adds complete catalog-onboarding progress and one consistent
  workspace projection. Authorized operators can see full tenant and
  per-marketplace totals, linked and unresolved offers, actionable queues,
  unqueued records, canonical products, and immutable decisions without
  triggering writes. The PostgreSQL verifier passes `21/21` at Alembic head
  `0017_marketplace_polling_runs`.
- EPIC 20 Task 2 verifies the complete isolated onboarding result: an
  authorized proposal confirmation atomically creates the canonical product,
  links the offer, records the immutable decision, updates onboarding counts,
  and exposes the reviewed result through public product, detail, offer, and
  comparison reads. The memory-backed verifier passes `33/33`; saved real
  marketplace proposals remain untouched pending human review.
- The embedded public Market Terminal now has a flat, light, high-contrast
  editorial presentation aligned with the review workspace. Existing public
  API behavior remains intact; saved-data verification passes `42` checks and
  exact `390x844` browser emulation confirms product selection, offers,
  comparison, and history without horizontal overflow.
- Live aligned-category verification now isolates a failed source instead of
  discarding successful evidence. The 2026-10-12 refresh retained `60` GGSEL
  and `1,284` FunPay offers after Playerok returned `HTTP 502`, classified all
  `77,040` available pairs as `NO_MATCH`, and correctly failed the overall run
  as incomplete.
- A bounded aligned-live mode is available in the existing catalog review
  preview. It selects at most one highest-scoring `NO_MATCH` pair per available
  marketplace combination, deduplicates shared offers, persists nothing, and
  leaves every catalog action to the authenticated human reviewer. The current
  complete check contains five proposals across FunPay, GGSEL, and Playerok.
- EPIC 20 Task 4 closes the software acceptance boundary with one deterministic
  offline command. Its `4/4` stages cover saved marketplace contracts, the
  mutation-free saved-data workspace, explicit operator onboarding through
  public catalog reads, and repository-backed public UI DTOs. Live evidence is
  opt-in; saved marketplace offers remain unapproved pending a human decision.

EPIC 20 software implementation is complete. EPIC 21 subsequently completed
production operations readiness: metrics export, alert routing, polling-history
retention, deployment configuration, and the final PostgreSQL operations gate.
Bounded human catalog review proceeds in parallel and is not replaced by title
inference.

EPIC 21 Task 1 adds an opt-in production metrics boundary around the existing
worker. Scheduler counters and latest marketplace batch gauges are rendered in
Prometheus text format and atomically written for an external textfile
collector. Labels intentionally exclude tenant/integration identifiers, source
URLs, credentials, and error details. Business processing and persistence are
unchanged.

EPIC 21 Task 2 adds deterministic operational-alert evaluation over existing
marketplace execution batches and dashboard summaries. Explicit source-volume
baselines, stable tenant/integration-aware fingerprints, delivery-neutral
severity/code routes, per-pass deduplication, sink-failure isolation, and safe
error classification are implemented without network or persistence coupling.

EPIC 21 Task 3 adds explicit polling-history retention without changing the
polling workflow. One caller-owned policy controls the UTC age cutoff,
newest-per-integration protection, and bounded batch size. Memory and PostgreSQL
repositories delete the same deterministic oldest-first IDs; tenant isolation,
transaction rollback, concurrent calls, and fresh-session persistence pass
against isolated PostgreSQL 17. Task 5 subsequently selects and wires the
initial production policy through deployment configuration.

EPIC 21 Task 4 adds an opt-in worker alert monitor, process-local lifecycle,
and redacted structured-log sink. Stable fingerprints drive opened, reminder,
escalated, and resolved transitions; acknowledgements suppress reminders until
severity increases or the condition resolves. Tenant dashboard reads occur in
the existing read scope and sink delivery occurs afterward. A failed dashboard
read leaves lifecycle state unchanged, preventing false resolutions. The
dashboard now distinguishes all failed generation attempts from exact
`generation_attempts_exhausted` terminal failures. External collector
configuration, cross-replica durable acknowledgement, and final
production-shaped operations verification remained after this task.

EPIC 21 Task 5 adds the production deployment boundary. The image now builds
from `uv.lock` and runs as a non-root user; a separate Compose model provides
API readiness, two PostgreSQL-lease-guarded worker replicas, unique textfile
metrics per replica, a textfile collector, explicit scheduled retention, and
`SIGTERM`-driven graceful shutdown. The initial 90-day/ten-run/500-row retention
policy is deployment configuration rather than business logic. Offline
deployment verification passes `25/25`; only the final isolated PostgreSQL
operations gate remained before EPIC 21 completion.

EPIC 21 Task 6 closes that gate against isolated PostgreSQL `17.10`. Two worker
runtimes prove lease exclusion/release, durable safe polling outcomes, tenant
isolation, rollback, replica metrics, alert lifecycle, scheduled retention,
fresh-process restart, and graceful stop in `38/38` checks. The verifier uses
only controlled local runners and performs no live marketplace, Telegram, or AI
calls. EPIC 21 is complete; external collector, secret-manager, and approved
authenticated-source rollout remain deployment work.

## Known Gaps

- GGSEL saved-response extraction now produces 60 snapshot-ready `ParsedOffer`
  objects with absolute catalog URLs.
- Playerok has live GraphQL item-list proof and produces real snapshot-ready
  parsed offers. The GraphQL response itself contains no `currency` field, so
  the `RUB` fallback must remain documented and covered by drift monitoring.
  Optional verified game/category filters support targeted source batches.
  `ParsedOffer` now retains exact source category ID/name evidence without
  treating it as a canonical category.
- Saved-payload drift monitoring, production runtime configuration, and the
  combined PostgreSQL operations gate are complete; external collector and
  secret infrastructure remain before unattended target deployment is approved.
- Core readiness is no longer blocked by domain architecture; remaining work is
  production runtime and operational integration.
- FunPay saved-response extraction now produces one snapshot-ready `ParsedOffer`
  from a real public listing response.
- The current real saved payloads do not yet prove a same-product comparison:
  none of `1,280` cross-marketplace title pairs reaches `REVIEW` or
  `AUTO_MATCH`. Aligned live Minecraft key categories improve the strongest
  score to `0.714` across `114,640` current pairs but still produce no `REVIEW` or
  `AUTO_MATCH`. A curated canonical catalog and confirmed exact-variant links
  are needed before presenting that core user value as live-ready. The internal
  positive-link service and audited match-review API are ready, but no
  production reviewed link set is populated yet. The current aligned payloads
  remain below the unchanged review threshold, so the review queue correctly
  returns no real-data candidates for that set. The system proposal queue can
  expose those `NO_MATCH` offers for catalog bootstrap, atomically confirm new
  canonical products, or resolve a proposal to its displayed existing nearest
  product with immutable human evidence. The authenticated operator workflow
  is available, but a production-reviewed link set is not populated yet. The
  workspace now exposes complete onboarding progress separately from its
  bounded queue payloads, so this remaining operational gap is measurable
  without fabricating matches.
- Snapshot creation is skipped when parsed offers from any marketplace do not
  contain normalized price and currency.
- Ingestion, scoring, and durable content processing are separate services and
  still require production process/bootstrap configuration.
- Production deployment can now start from `scripts/run_mediaengine_worker.py`;
  guarded public-source polling has passed against live GGSEL, Playerok, and
  FunPay data in isolated PostgreSQL. Tenant-scoped polling history now retains
  safe success, failure, and skip evidence across restarts. Unattended polling
  now has a production Compose/runbook boundary with leased replicas, health
  checks, metrics collection, explicit retention, and graceful shutdown. It
  passed the final operations verification. The Playerok worker now resolves
  tenant-scoped external environment secrets, while target deployment of those
  secrets and collector infrastructure remains.
- Public Market Terminal integration still needs a frontend location decision
  for public launch and a product decision on category exposure. An embedded
  dependency-free `/terminal` shell now consumes `/api/v1/public` routes for
  backend-to-visual contract validation. The shell also reports a responsive
  runtime summary of products, offers, categories, and recent price drops from
  those existing responses, with explicit request busy states. Marketplace
  filtering and catalog sorting now delegate to the existing public product
  query contract instead of duplicating those rules in the browser. Available
  category summaries and optional price bounds are actionable filters through
  the same contract. Catalog filters and explicit product selection now use
  shareable URL state with browser Back/Forward support. Latest price-change
  and category routes are available. The embedded history view keeps currencies
  in separate visual series and reports low/high/latest values per currency,
  without performing conversion. Price-drop cards with canonical product IDs
  now open the existing product comparison flow; unlinked events remain
  informational. The embedded shell now escapes all dynamic labels at its
  `innerHTML` boundary and serves document-level CSP, anti-framing, permission,
  referrer, and MIME-sniffing protections. Product detail rendering rejects
  stale asynchronous responses and exposes an accessible loading state. Catalog
  rendering also rejects stale search/filter responses, and only the latest
  catalog request may complete the shared busy state. Product summary, offers,
  comparison, and history failures are isolated so successful detail sections
  remain available during a partial public API failure. All browser requests to
  the public API now share a bounded timeout with deterministic cleanup and a
  readable retry-oriented error instead of allowing indefinite loading. The
  browser response boundary accepts only non-empty JSON objects and replaces
  malformed, HTML, or structurally unknown responses with stable safe errors.
  Dynamic API status, category, price-drop, offer, comparison, and history
  updates are exposed as polite, named assistive-technology regions. The history
  visual no longer emits style attributes, allowing the terminal document to
  enforce same-origin styles without the CSP `unsafe-inline` exception. Category
  and price-drop feeds now reject stale refresh success and failure responses
  through independent local request versions. Keyboard users can bypass primary
  navigation into the catalog, and price-drop navigation preserves orientation
  by focusing the selected product heading with a visible focus indicator. The
  unified offline UI verifier now passes `44` checks across delivered shell
  assets, strict CSP, all public endpoint bindings, and repository-backed DTOs
  seeded from real saved GGSEL, Playerok, and FunPay responses.
  The PostgreSQL-backed verifier additionally passes `69/69` checks through the
  default FastAPI composition root at Alembic head
  `0017_marketplace_polling_runs`, including signed two-page product traversal,
  committed repository rows, and reads after engine-pool recreation.
  Shell-owned consumer copy is now Russian; marketplace, product, and currency
  names continue to be rendered exactly as supplied by public data.
  Repository-backed public products now continue across every supported sort
  through signed, filter-bound UUID anchors, and Market Terminal exposes an
  accessible append-only control without synthetic offsets. Offers, history,
  changes, and categories remain bounded first pages until their projections
  have compatible stable cursor identities. Saved marketplace payloads do not
  contain historical previous snapshots or category fields retained by
  `ParsedOffer`.
  PostgreSQL-specific public query adapter work can be added later only if direct
  SQL read optimization is approved.
- Live Telegram delivery is not yet verified; credentials, exact test-chat
  confirmation, live flags, and PostgreSQL verification database were not
  supplied.
- No production AI provider is wired into the marketplace pipeline.
- Raw marketplace credentials are not stored in PostgreSQL. Playerok
  execution-time retrieval is implemented through tenant/integration-scoped
  `env://` deployment references; guarded target-VDS live acceptance remains.
- Password hashing currently uses a standard-library PBKDF2 boundary so Task 2
  could remain dependency-neutral; production hardening should revisit Argon2id
  if adding a dependency is approved.

## Catalog Launch Batch

EPIC 23 preparation completed against live GGSEL, Playerok, and FunPay data on
2026-10-22. The sources yielded `1,498` snapshot-ready offers and `114,640`
cross-marketplace pairs; all remained `NO_MATCH` under unchanged thresholds.
The bounded review check exposes five deduplicated proposals and creates no
catalog mutation. Current Playerok cape-bundle evidence must not be linked to
base-game offers. A loopback-only PostgreSQL runner now applies the existing
migrations, seeds the batch idempotently, and retains authenticated operator
decisions across application restarts. The retained isolated workspace now
contains two canonical products, six immutable decisions, five active links,
and one retired confirmed link. Read-only post-review verification passes
`45/45`, including public comparison truth and fresh-engine persistence.

## Market Terminal Diagnostics

Package 5A now provides real HTML `404` and safe terminal `500` documents while
preserving JSON errors for `/api/...`. Sanitized backend and authenticated
frontend incidents are deduplicated in memory or PostgreSQL revision
`0019_diagnostic_incidents`; persistence uses a scope separate from failed
business work, 30-day retention, and a bounded rotating JSONL fallback on a
persistent Compose volume. The browser journal is server-authorized exclusively
for the current product-level `admin` role. It does not trust tenant membership
or a client role claim. Isolated PostgreSQL 17 verification covered concurrent
upsert, indexes/constraints, repeatable execution on retained test data, and
fresh-session persistence. Alembic downgrade/re-upgrade, current/check and
offline SQL pass. Full verification reports `605 passed, 60 skipped`, MyPy
reports `479` files without errors, and focused Ruff/format checks pass. Fallback re-ingest,
read-audit records, unauthenticated catalog reporting, and cross-node rate-limit
coordination remain explicit follow-up work.

Market Terminal package 6 technical acceptance now covers `213` repeatable
browser checks across the working catalog, product view, cabinet, four product
roles, diagnostics, HTML 404, mobile, native 200% zoom, keyboard navigation,
reduced motion, rapid navigation, and a 50-card CPU-throttled run. Runtime/CSP
errors and horizontal overflow were not observed. Brand-asset rights, external
listing availability, physical devices, and assistive-technology testing remain
release gates rather than completed checks.

## Offer Availability

Revision `0020_offer_source_observations` adds tenant- and integration-scoped
offer observations without changing `ParsedOffer`. Memory and PostgreSQL
repositories now keep an offer public while any known source remains active,
reactivate later sightings, reject stale state ordering, and retain legacy rows
without inventing source ownership. Reconciliation shares the existing
ingestion transaction and an empty result cannot mass-deactivate offers.

Runtime ingestion now carries per-run source completeness evidence for GGSEL,
Playerok, and FunPay. Explicit incomplete evidence overrides the compatibility
flag and prevents missing-offer reconciliation. The 2026-10-29 live check
verifies GGSEL `110/110` through two public API pages and FunPay `1442/1442`
through its closed showcase. Playerok now verifies merged bounded cursors,
final-page state, `totalCount`, parser coverage, and unique identities, but the
current unauthenticated live request was blocked by access protection. GGSEL and
FunPay can therefore reconcile complete integration runs; Playerok remains
fail-closed pending guarded authorized-session verification on the target VDS.
The local six-offer review catalog had one confirmed stale legacy listing,
FunPay `80145738` (HTTP 404). An authenticated reviewer retired it through the
manual lifecycle API in the isolated review database; the idempotent replay and
immutable audit action were retained without deleting history.

Revision `0021_offer_manual_availability` now adds an independent audited manual
lifecycle. Catalog reviewers can retire or restore one offer using a reason,
expected version and idempotency key; the lifecycle transition and immutable
admin action are atomic. Retired offers are hidden from ordinary repository and
public reads while the offer, canonical link and downstream history remain
stored. PostgreSQL 17 verification passes `30/30`, including tenant isolation,
concurrent replay, rollback and fresh-engine persistence. Alembic backfill,
downgrade/re-upgrade, current/check and offline SQL pass; full Pytest is `636
passed, 60 skipped`, MyPy is clean across `489` files, and focused Ruff/format
pass. FunPay `80145738` is now absent from ordinary and public reads in the
isolated review database; this does not claim a production mutation.

The working Market Terminal cabinet now exposes this lifecycle through a
tenant-scoped operator panel rather than requiring a hand-built API call.
Marketplace and external ID lookup, current state/version, mandatory reason,
explicit confirmation and safe idempotent retry are implemented. Browser
verification passes `72` fixture-only checks; full Pytest is `637 passed, 60
skipped`. The separate durable post-review verifier confirms the real isolated
workspace state without mutating it.

Complete-source pagination and evidence add fifteen focused regression checks;
the current full project result is `660 passed, 60 skipped`, with MyPy clean
across `492` source files and focused Ruff/format clean. The live evidence
command verified GGSEL and FunPay without mutating catalog or availability
state; Playerok returned an explicit access-protection failure rather than a
fabricated or partial success.

The Market Terminal catalog and seller cabinet now share a guarded page
transition: unfinished first paint is covered by an opaque application surface,
internal document navigation uses the same centered animated mark, and reduced
motion/no-JavaScript/BFCache paths remain usable. Cabinet-only demo copy, the
internal footer, the UUID instruction and redundant full-width dividers were
removed. Current browser verification passes `72/72` review checks and `52/52`
access, diagnostics and transition checks; full Pytest is `668 passed, 60
skipped`, and MyPy is clean across `494` source files.

The catalog now has one bounded five-category MVP taxonomy: games and items,
keys and gifts, accounts, subscriptions, and balance top-ups. Public category
reads return all five stable codes even when a category has no products and
normalize recognized legacy category values. New canonical products require an
explicit reviewer-selected category; the choice participates in idempotency and
is persisted through the existing canonical-product field. Saved-data preview
classification uses explicit title evidence only and leaves uncertain products
unclassified. Memory-backed readiness passes `47` checks and the seller review
browser flow passes `75` checks, including the five-option category decision.
Full Pytest reports `678 passed, 60 skipped`, and MyPy is clean across `496`
source files. The PostgreSQL proposal verifier was updated for the category
contract but was not rerun locally because the Docker daemon was unavailable;
this change introduces no database migration.

Marketplace source categories now cross the parser and repository boundary as
nullable evidence. GGSEL saved data provides section IDs for `60/60` offers;
Playerok provides category IDs and names for `20/20`; the supported FunPay
preview contract provides neither for its saved offer. Revision
`0022_offer_source_categories` persists the fields and adds a tenant/marketplace
lookup index. The review workspace displays exact source evidence while keeping
the five-category canonical choice explicit and human-controlled. Isolated
PostgreSQL 17 verification passed clean upgrade, `current`, `check`,
downgrade/re-upgrade, fresh-session persistence, partial-upsert preservation,
and rollback. Browser verification passes `76` checks; full Pytest reports
`680 passed, 61 skipped`, and MyPy is clean across `497` source files.

## Architecture Review

Current architecture separates:

- marketplace retrieval and extraction;
- normalization into internal offer format;
- repository contracts and memory implementations;
- deterministic matching;
- pipeline orchestration.

EPIC 13 final verification adds one production-shaped 83-check PostgreSQL path
across ingestion, scoring, content, publication intent, restart, overlap,
rollback, Scheduler delegation, and audit evidence. EPIC 14 connects the Telegram
adapter to durable publication state and passed isolated PostgreSQL verification;
the optional guarded live test-chat message remains unperformed. EPIC 15 Task 1
adds a separate read model and API boundary without coupling HTTP transport to ORM
or lifecycle repositories. EPIC 15 Task 2 adds guarded application commands with
atomic immutable audit rows. EPIC 15 Task 3 completes the operational admin
boundary with dashboard/readiness/OpenAPI hardening. EPIC 16 Task 1 adds durable
tenant ownership, Task 2 adds seller authentication/authorization, Task 3 scopes
existing workflows through `TenantContext`, and Task 4 verifies the complete
tenant isolation loop against PostgreSQL. EPIC 17 Task 1 adds the tenant-owned
marketplace integration persistence foundation. EPIC 17 Task 2 adds the
credential metadata and redaction boundary. The Playerok worker now consumes
tenant/integration-scoped external deployment secrets without persisting raw
credential material. EPIC 17
Task 3 adds tenant-scoped seller integration routes with permission checks and
redacted credential responses. EPIC 17 Task 4 adds Scheduler-facing integration
selection without moving marketplace business logic into Scheduler. EPIC 17 is
functionally complete; Playerok execution-time credential retrieval is now
implemented behind the existing opaque-reference boundary, while guarded live
target-VDS acceptance remains outstanding. EPIC 18 continues
marketplace data reliability closure: GGSEL, Playerok, and FunPay are verified
from real saved/live payloads as snapshot-ready, and a strict saved-payload
drift guard is present. Runtime bootstrap/process helpers and the worker command
now centralize repository scope, Scheduler construction, job registration, and
safe shutdown. Guarded live polling and durable per-integration run history are
verified; unattended production scheduling should still wait for collector and
secret infrastructure plus authenticated-source credential retrieval. The
PostgreSQL operations gate and deployment configuration are complete.

The working Market Terminal now consumes the repository-backed public catalog
hub projection. Verified game/service hubs appear as compact square-icon
navigation, a selected hub exposes only its reported subsections, and both
filters persist through `hub/section` URL parameters. The existing large cards
remain the `Актуальное` stream. The editorial presentation manifest currently
allows only Minecraft with its registered local asset; unknown hub codes and
legacy offers without exact source-rule classification remain hidden rather
than being guessed from titles. Public UI readiness passes `49` checks over
saved GGSEL, Playerok, and FunPay payloads. Full Pytest is `705 passed, 63
skipped`, MyPy is clean across `509` files, and focused Ruff/format plus
JavaScript syntax checks pass.

The seller cabinet now manages persisted marketplace source-category rules
through tenant-scoped APIs. Category choices come only from active source
observations owned by the selected integration, including already linked offers;
another connection to the same marketplace cannot leak its categories. Each
rule remains scoped to one explicit marketplace integration. The production
runtime composition injects the same verified Minecraft/five-section taxonomy
into GGSEL, Playerok, and FunPay runners. Classification is applied on the next
successful source observation; there is no implicit title matching or
unaudited historical bulk rewrite.
Focused service/API/repository/runtime/shell verification passes `60` tests,
the complete suite is `710 passed, 63 skipped`, MyPy is clean across `512`
source files, and public UI readiness remains `49/49` over all three saved
marketplace contracts. The exact integration-scoped repository path was then
verified twice against isolated PostgreSQL 17.10 at migration
`0024_offer_catalog_fields`: fresh-session persistence, same-tenant integration
isolation, cross-tenant isolation, scoped deactivation, category preservation,
and rollback passed. Alembic `current`, `check`, and offline SQL passed; the
resulting full suite is `712 passed, 62 skipped`. The temporary container and
volume were removed without touching a project or production database.

The 2026-11-01 read-only source recheck confirmed complete live extraction for
GGSEL (`111/111`) and FunPay (`1349/1349`). GGSEL supplied source category ID
`66568` for every offer in the Minecraft Keys category but no category name.
FunPay supplied neither category field through its supported public preview
contract. Playerok returned a rate-limit response, so no new Playerok readiness
claim was made. The live verifier now prints deterministic source-category
coverage for each successful marketplace batch.

On 2026-11-03 the FunPay production pipeline closed that context gap without
HTML title inference: it propagates a numeric source category only from a
trusted `funpay.com/lots/<id>/` integration URL. Live verification returned a
complete `1319/1319` snapshot with category ID `1015` on every offer and no
fabricated category name. Untrusted hosts, offer URLs, nonnumeric paths, and
non-HTTP URLs remain unclassified. GGSEL returned `116/116` with category ID
`66568`; Playerok remained explicitly rate-limited.

The complete GGSEL source-rule lifecycle was live-verified on 2026-11-03
against isolated PostgreSQL 17.10. Three real polls produced a current `116`
offer snapshot for source category `66568`: the first stored evidence without
classification, the second applied one explicit `minecraft/keys` rule to
`116/116`, and the third preserved the rule-backed classification plus one
explicitly reviewed canonical link. The repository-backed public read exposed
the Minecraft `keys` hub before and after a fresh-engine restart. The verifier
passed `17/17`; Alembic reached `0024_offer_catalog_fields` with clean
`current`, `check`, and offline SQL; focused tests passed `43`, full Pytest
passed `710` with `64` guarded skips, and MyPy passed across `513` source
files. This proves the isolated production-composition path, not deployment of
the verification rule into a production tenant.

The Market Terminal browser release gate is now data-driven rather than tied
to the former fixed Minecraft seed. It derives search, marketplace,
comparison, and deep-link expectations from the current public API and waits
for the actual page-transition lifecycle before interaction. The accepted
Chromium run passed `111/111` checks over desktop, mobile, 320 px, native 200%
zoom, keyboard, accessibility, 404, offline/retry, and direct-link flows with
no runtime/CSP errors. Off-screen card rendering is deferred for non-compact
grids; the final 50-card CPU-4x run measured a `133 ms` maximum long task,
compared with approximately `286 ms` before the optimization. Full Pytest is
`714 passed, 64 skipped`; MyPy is clean across `514` files. Repository-wide
Ruff and format remain blocked only by `57` and `14` pre-existing unrelated
Python findings respectively.

EPIC 24 Task 1 adds a deterministic read-only catalog promotion manifest. It
exports only canonical products referenced by active links that have immutable
confirmed decisions, preserves exact marketplace/source evidence, counts but
excludes retired confirmations, and rejects incomplete or unreviewed state. A
SHA-256 payload digest detects manifest changes without being presented as a
signature. Focused Pytest passes `13` tests; focused Ruff, format, and strict
MyPy pass. Against a clean isolated PostgreSQL 17 database at
`0024_offer_catalog_fields`, the verifier passed `14/14` for memory/PostgreSQL
parity, idempotent rerun, tenant isolation, fail-closed behavior, zero repository
mutation, and fresh-engine persistence. Target preflight/import has not started.

EPIC 24 Task 2 adds a deterministic read-only target preflight. It validates the
manifest digest, requires a real active target tenant and fresh target offers,
and reports create/reuse/link actions separately from sanitized blocking issues.
Product ownership/definition conflicts, source-evidence drift, retired offers,
and conflicting links fail closed. Focused verification passes `19` tests with
clean Ruff, format, and strict MyPy. The isolated PostgreSQL 17 verifier passes
`20/20`, including memory/PostgreSQL parity, deterministic rerun, zero target
mutations, same-database ownership conflict detection, and fresh-engine
persistence. Full Pytest is `733 passed, 64 skipped`; MyPy is clean across `520`
source files. This preflight remains read-only and is consumed by Task 3.

EPIC 24 Task 3 adds the guarded atomic importer. It accepts only an unchanged
`ready` preflight with an exact target-bound approval phrase, recomputes target
state under a resource-level transaction lock, applies only proposed product
and link mutations, and appends immutable audit in the same transaction.
Idempotent restart replay, stale-plan rejection, audit-failure rollback, and
concurrent-worker serialization are verified. Revision
`0025_catalog_promotion_audit` extends the existing admin-action constraints;
no new persistence abstraction was introduced. The isolated PostgreSQL `17.10`
verifier passes `29/29`, Alembic current/check/downgrade/upgrade/offline SQL
passes, full Pytest is `738 passed, 64 skipped`, and MyPy is clean across `548`
files. Production target rollout has not been performed.

EPIC 24 Task 4 adds a two-phase cross-environment release gate. Preview builds
the current source manifest and target preflight without writes. Apply requires
independent target database, backup, monitoring, approval, actor, request,
idempotency, and reason guards before delegating to the atomic importer. It then
verifies target `no_changes`, product/link ownership, immutable audit, and
repository-backed public visibility. Two isolated PostgreSQL `17.10` databases
passed `12/12`, including missing-guard rejection and fresh-engine duplicate-free
replay. The production Compose file now exposes this gate only as a separate
one-shot `catalog-release` profile: preview is the default, apply remains
explicit, no ports or storage are attached, and operator values stay outside
Git. A read-only GitHub Actions gate now runs changed-file Ruff/format, full
typing/tests/deployment verification, and a second PostgreSQL `17.10` job with
two disposable release databases. Initial run `42778551173` passed both jobs,
including release `12/12`; the expanded deployment verifier passes `38/38`,
full Pytest is `750 passed, 64 skipped`, and MyPy is clean across `553` files.
Repository-wide Ruff/format still expose `58` and `15` unrelated legacy
findings, so only changed Python files are blocked today. No production database
was changed; real target commissioning remains an operator action.

EPIC 25 narrows the first public catalog to three subscription products:
one-month ExitLag, Duolingo Super, and Spotify Premium Individual plans. The
three service hubs now exist in the shared taxonomy with the stable
`subscriptions` section, and explicit service titles resolve to that category.
Existing Minecraft rules remain compatible but Minecraft is outside the launch
assortment. Focused taxonomy and seller API verification passes `25` tests.
The current GGSEL category API and guarded read-only verifier now prove complete
live source coverage for ExitLag `80/80`, Duolingo `30/30`, and Spotify
`305/305`; exact one-month candidates exist for all three launch products and
their selected outbound URLs return HTTP `200`. No source result was persisted
or auto-approved. Focused checks pass `19` tests, full Pytest passes `766` with
`64` guarded skips, and strict MyPy passes `530` files. Three explicit human
review decisions, exact canonical linking, target promotion, and three-card
browser acceptance remain outstanding.

On 2026-11-21 the existing PostgreSQL review runner gained an explicit
`--epic25-live-data` mode for the three verified monthly offers. Deterministic
tenant integrations and source-category rules precede classified offer writes.
After a database restart, two live runs retained `3 offers / 3 proposals /
0 decisions`, with `3 integrations / 3 rules` and correct subscription hubs.
The review API/UI now accepts an explicit clean canonical name, preserves the
raw title, and fingerprints the reviewed name for idempotency; omitted API
names retain the previous behavior. No human review decision was automated.
Full Pytest passes `773` with `64` skips; focused tests pass `66`; strict MyPy
including Alembic passes `556` files; changed-file Ruff/format pass. The review
browser passes `79` fixture-only checks on repeat after one CDP timeout;
deployment checks pass `38/38`. Alembic current/check pass at
`0025_catalog_promotion_audit`. Three real review decisions, target promotion,
and final public-catalog acceptance remain pending, not completed.

On 2026-11-22 the user completed the three EPIC 25 review decisions. Read-only
post-review verification passes `55/55`: three products, three active links and
three immutable confirmations survive fresh sessions and public comparison.
The agreed category is subscriptions; key/account activation/new-account
delivery are separate purchase conditions. Two user-approved local category
corrections now have separate immutable admin actions at revision
`0026_product_category_audit`. Source offers, titles and original decision
checksums are unchanged; exact correction replay creates no duplicate audit.
The operator-only correction service/CLI reuses existing repository scopes,
tenant guards and audit storage; no new public administration endpoint or
structured delivery-method field was introduced. Different delivery methods
must not be merged without verified variant handling; the first release still
has just one reviewed offer per product. Focused memory/CLI/PostgreSQL tests
pass `15`, full Pytest `787` with `65` guarded skips, strict MyPy `562` files,
and changed-file Ruff/format pass. Alembic lifecycle/current/check/offline SQL
pass on an isolated test database. Target promotion and final public browser
acceptance remain outstanding; no production release is claimed.

EPIC 25 local first-version acceptance passed on 2026-11-22 after the user
selected a local launch. Fresh GGSEL data matched all three reviewed identities
and source fingerprints. The existing release service transferred three products
and links into a separate persistent local catalog database; exact fresh-process
replay returned the same audit and source checksums remained unchanged. A target
backup was restored to a disposable database before apply. The working catalog
is available at `http://localhost:8000/terminal`, with the original review
environment retained separately. Official-source local imagery and shared hub
navigation now cover ExitLag, Duolingo and Spotify without title-based guessing.
Browser acceptance passes `127` checks; full Pytest `793 passed, 65 skipped`,
MyPy `562` files, focused Ruff/format and Node syntax pass. See
`docs/EPIC_25_LOCAL_RELEASE.md` for operational details. This is a three-product
local catalog with one GGSEL offer per product, not public production, scheduled
local ingestion, licensed public brand use or completed delivery-method filters.

FunPay subscription source access was verified on 2026-11-22 for the same three
services. The existing extractor now optionally retains structured parameters
and availability beside ParsedOffer while preserving its existing outputs. A
guarded read-only verifier rejects unknown/different fulfillment and duration
conflicts rather than claiming every monthly listing equivalent. The local
review runner queues one ExitLag PC digital-code candidate using the existing
source metadata and repositories. Two runs retain four source offers, three
links, one unresolved proposal and three original decisions; the fresh queue
suggests the existing ExitLag product. No confirmation/promotion was automated.
Existing GGSEL/product/decision checksums and the separate published catalog
remain unchanged. Duolingo plan and Spotify fulfillment still need evidence;
universal runtime method modelling/filtering remains unfinished. Focused tests
pass `50`, full Pytest `822` with `65` skips, MyPy `564`, and focused Ruff/format
pass. Post-review PostgreSQL verification remains `55/55`, Alembic current/check
remain clean at `0026`. See `docs/EPIC_25_FUNPAY_REVIEW.md` for the manual gate.

The FunPay review verifier's ID-based sample selection has now been replaced
with the existing comparator's minimum-price selector, matching the user's
resale-sourcing goal. Price ranking never bypasses source blockers or human
equivalence review. Live inspection found a `208.96 RUB` monthly PC code, but
its detail restricts region, account history and activation time; it was not
staged or published as equivalent. No source/public database or human decision
was changed by this correction. Net resale profit and automatic eligibility
are not claimed. Focused tests pass `61`, full Pytest `833` with `65` guarded
skips, strict MyPy `564` files and changed-file Ruff/format pass.

The user confirmed an all-regions policy with comparisons only within identical
activation conditions. `ParsedOffer` now supports a strict optional immutable
activation profile; migration `0027` persists it as nullable JSONB without legacy
backfill. Memory/PostgreSQL updates without evidence clear stale profiles.
Grouping separates known profiles, and shared selection/difference/public reads
reject unknown or conflicting multi-offer conditions without asserting savings.
Single source prices remain visible. Source mapping, structured review entry,
public variant selection and condition-aware historical analytics are not yet
complete. Full Pytest passes `866` with `65` guarded skips, MyPy `571` files,
changed-file Ruff/format and JS syntax pass. Repeated isolated PostgreSQL runs
pass `9/9`, migration upgrade/check/downgrade/upgrade/offline SQL pass; local
catalog/review databases were backed up and migrated with unchanged original
data checksums. Both servers retain the original data and source post-review
verification passes `55/55`. See `docs/EPIC_25_ACTIVATION_COMPARABILITY.md`.
