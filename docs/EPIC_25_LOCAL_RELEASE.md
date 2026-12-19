# EPIC 25 - Local First Version

Initial launch verified on 2026-11-22; bounded price-refresh update verified on
2026-11-25. The user explicitly selected a local launch, not a VDS or
public-domain deployment. Dated publication prices below are historical.

## Local recheck (2026-12-19)

All six approved sources ran. GGSEL Duolingo (65 RUB, previously 50),
GGSEL Spotify (250) and FunPay ExitLag (754.58) refreshed. GGSEL ExitLag,
FunPay Duolingo and FunPay Spotify failed scope checks; their saved prices
are not current quotes. No source was removed.

The user approved Spotify FunPay 57701112 for comparison. Revalidation
blocked publication: absent from 1,438 parsed category rows; the direct
page still names Ibrosky33 but no longer specifies old-account renewal
in its title. The original 157.35 RUB quote was not reconfirmed.

Discovery now prefers observed prices without a subsequent source failure
per product, retaining every linked identity for exclusion. When none qualify,
the saved baseline remains a research reference only. The Spotify baseline
changed from 163.97 to 250 RUB; a read-only scan found 9 cheaper GGSEL
and 93 cheaper FunPay candidates, not verified equivalents or resale profits.
Verified with 56 focused tests including isolated PostgreSQL intake and
68 synthetic refresh checks on a separate restored catalog.

## Replacement Shortlist (2026-12-08)

A read-only review of the two missing-source categories found no unambiguous
one-month Duolingo Super key in the 29-item GGSEL response: almost all titles
are annual, and the remaining multi-duration title advertises both one and
twelve months. The existing strict duration filter correctly returns zero;
it was not weakened and no annual product was added to the monthly assortment.

FunPay Spotify returned 1502 active parsed offers, 302 monthly screened rows.
Existing price selection produced these three research candidates:

| Source | Observed RUB | Seller / detail evidence |
| --- | ---: | --- |
| [57701112](https://funpay.com/lots/offer?id=57701112) | 157.35 | Ibrosky33; Individual month, renewal for existing accounts; brief seller description claims email-based fulfillment and no VPN, but region/full account requirements are not established |
| [21964871](https://funpay.com/lots/offer?id=21964871) | 164.23 | Plumbure; changes account region to Egypt, requires no active subscription, uses account email/login code; possible Egypt VPN, regional feature limitations |
| [48132628](https://funpay.com/lots/offer?id=48132628) | 164.26 | MidnightEuphoria; Egypt-region account activation with account access, possible VPN, unavailable regional features and additional seller restrictions |

All three detail pages returned HTTP 200 and expected description sections.
Source claims are not independently purchased/tested or verified conditions.
The changed ExitLag GGSEL `5077855` detail also returns HTTP 200 and describes
license-key activation, but does not restore evidence for the old multi-country
title. The title-drift guard remains in force; no source metadata was rewritten.

Only Spotify `57701112` was staged through the existing private review intake
after a second exact-ID/seller/price check. It remains unlinked with unknown
activation conditions. Replay returned `already_known`, not a duplicate.
Private state is now **16 offers / 6 links / 3 products / 6 decisions /
10 pending**. Public offer records are identical before/after intake, still
three products/six links. No canonical review or release was applied, and no
old source was retired. See the local recheck above for the approval outcome.

This operation reuses parsers, screening, selector, repository scopes and human
queue without application-code, migration, dependency or AI/Telegram changes.
Captured source details, full Duolingo response and intake/replay evidence are
local temporary artifacts outside Git. These point-in-time prices must be
revalidated before publication; neither marketplace-wide minimum nor profit
or full activation equivalence is claimed.

## Same-Identity GGSEL URL Recovery (2026-12-08)

A read-only four-source diagnosis confirms Spotify GGSEL `102361507` is still
present in a complete 531-item response: title, seller, category and currency
are identical, but the English URL slug changed. ExitLag `5077855` also changes
its title (Russia instead of Russia plus other countries); Duolingo GGSEL
`103585387` and Spotify FunPay `79355854` are absent from their respective
29-/1504-item responses. Absence from the returned listing is not proof of
permanent deletion. No source was silently replaced or retired.

The reviewed-price merge now permits a narrow same-identity GGSEL URL exception:
both URLs must be HTTPS, exact trusted GGSEL hosts, no credentials/nonstandard
port/query/fragment, and a canonical product path with the exact same numeric
ID suffix. Only the slug/language can differ; title/seller/category/currency,
active source mapping, ownership and row-lock checks remain mandatory. Other
marketplaces do not receive this exception. The original saved URL and all
reviewed metadata/conditions are retained, not rewritten to the new source URL.

An actual single-source Spotify GGSEL run now persisted one real observation
at `250 RUB`, with no new event/product/link or deactivation. Its public offer
reports observation `2026-12-08T04:55:41.413180Z` and no unresolved source-failure
timestamp. The older failing FunPay quote remains distinctly marked. Combined
with the preceding two FunPay successes, three exact sources have fresh evidence;
this is not a new successful six-of-six batch or periodic-worker guarantee.
ExitLag title drift stays blocked; the two missing offers stay unconfirmed.

Verification: focused runner tests `79 passed`; full Pytest `1048 passed, 66
skipped`, MyPy `588`, changed-file Ruff/format pass. URL regression cases cover
valid translated slugs and wrong IDs, deceptive hosts, credentials, query/
fragment variants, traversal, ports, schemes and missing URLs. Title/seller/
category changes still fail and preserve price/history. A fresh retained-catalog
backup was restored into a separate disposable DB: **68 PostgreSQL checks** pass,
including translated-slug price-only merges preserving old URLs, atomic rollback,
concurrent condition review/unlink, Scheduler and fresh-engine persistence.
The disposable DB was removed; working databases/volume and backup retained.
No migrations, dependencies, AI/Telegram calls, UI redesign or approval bypass.

## Source Refresh Recheck (2026-12-08)

Attempting to prepare the November shortlist exposed a real GGSEL API change:
category requests with legacy `wmz`/`wmr` currency codes return HTTP 422 with
`The selected currency is invalid`. Controlled requests with `USD` and `RUB`
return HTTP 200. The fetcher now sends these ISO codes for English/Russian
categories respectively. Response price fields and normalizer arithmetic remain
unchanged; no currency conversion or relaxed evidence check was added.

Two regression cases cover both languages and preservation of raw `price_wmr`.
Focused GGSEL tests: `30 passed`; full Pytest `1031 passed, 66 skipped`, MyPy
`588`, changed-file Ruff/format and whitespace checks pass. The existing
Starlette/httpx warning remains. No schema or dependency changes.

Live approved-offer refresh was attempted before and after the correction.
Both batches refreshed two of six exact sources (FunPay ExitLag/Duolingo) and
reported four failures, returning a nonzero launcher result. Failed sources
retain saved prices and expose failure timestamps; these batches are not
reported as six successful fresh quotes. After correction, two GGSEL sources
reach the normal reviewed-source guard rather than failing with HTTP 422;
the third still fails retrieval. Spotify FunPay also fails the source guard.
The Scheduler reports completion of the batch itself, not success of every
integration; the launcher's failed-integration count remains the relevant result.

Additional read-only exact-ID category checks establish:

- GGSEL ExitLag returns 108 parsed items with complete response coverage.
  Approved ID `5077855` is present at `449 RUB`, but its title now says Russia
  rather than the previous Russia-plus-other-countries title and its URL slug
  changed. The existing metadata guard correctly prevents a silent rewrite.
- Candidate ExitLag `103758568` is present at `459 RUB`, not November's
  `449/539 RUB`. It is no longer cheaper than the currently observed approved
  seller. Both quotes are source observations, not newly persisted prices.
- GGSEL Duolingo returns 29 items; approved `103585387` is absent. Do not infer
  permanent deletion or substitute a new seller automatically.
- FunPay Duolingo returns 319 active parsed items; candidate `82141660` is absent.
  Its old `10/30 RUB` prices cannot support publication now.

No November candidate was approved or promoted. The public catalog remains
three products/six source links; no products, links, source metadata or condition
profiles were rewritten. Two real price-history observations per batch were
persisted through the existing pipeline. Exact approved scope preflight passes.
Network evidence is stored outside Git in OS-local temporary artifacts.

Next publication work requires current source evidence and explicit re-review
of changed seller terms/metadata, not bypassing the guard, inventing availability
or adding the historical shortlist merely to fill the catalog. No periodic
worker was running during these two one-shot batches; this operation does not
claim reboot-autostart or unattended polling restored. No AI/Telegram call ran.

## Interface Copy Cleanup (2026-12-08)

Removed redundant marketing/introductory copy from the working catalog and
cabinet: hero eyebrow/description, review-rule block, repeated section kickers,
queue explanations, metric suffixes and duplicate marketplace/similarity labels.
The login now says simply "Вход". The compact intro uses existing design tokens.
No new styling system, business behavior, data, approval or source changed.
Form labels, accessible logo names, errors, source conditions, saved-price and
price-only caveats, confirmation consequences and security warnings remain.
The separate developer preview keeps its explicit preview identification.

Verification: focused terminal tests `47`, full Pytest `1029 passed, 66 skipped`,
MyPy `588`, changed-test Ruff/format and JS syntax pass. Actual desktop/mobile
catalog, login and private queue checked in a separate browser: three catalog
cards, fifteen private offers/six links/nine proposals, no horizontal overflow,
runtime/CSP errors or review decisions submitted. Screenshots inspected; final
rendered nine accessible marketplace logos and duplicate-label removal pass.
The older fixture browser suite stops on its pre-existing obsolete `.resolve`
button selector; it is not claimed fully passed or repaired by this copy task.
The existing Starlette/httpx warning remains.

### Cabinet Regression Follow-up (2026-12-08)

The separate follow-up repairs only the browser verifier, not application
behavior. Its obsolete `.resolve` button queries now target the current
`resolve-existing` radio choice. Unsafe source-link checks distinguish outbound
links from the legitimate internal activation-review link. Generic first-dialog
queries now name `#decisionDialog`, since activation review has its own dialog.
No assertion was removed, no source URL was made trusted and no business
validation was weakened to make the test pass.

The complete suite now passes **79 browser checks**, using intercepted API
fixtures only: authentication errors, tenant permissions, lifecycle confirmations,
safe source links, exact canonical target, escaped titles, queue filters, required
facts, cancel/Escape/focus trapping, conflict/ambiguous retry, 200% native zoom,
800/390/320 px layouts, reduced motion, category/name validation, logout,
permission revocation and stale responses across tenants/sessions. No real
repository writes or marketplace requests were performed. Desktop/mobile/dialog
screenshots were inspected. JS syntax and `git diff --check` pass. This is browser
emulation, not physical-device or screen-reader certification; previous full
Python-suite results above are historical for the application cleanup.

## Candidate Source Recheck (2026-11-27)

Read-only recheck of the nine private candidates found six description pages
and three HTTP 404 responses. Fresh category reads now quote GGSEL ExitLag
`103758568` at `539 RUB` and FunPay Duolingo `82141660` at `30 RUB`, not their
old `449/10 RUB` discovery prices. Other candidates include a trial, a family
plan, a heavily restricted key or unresolved variants. No candidate or public
offer was updated/approved/retired/promoted. The existing six-offer refresh
worker remains unchanged; extending it is required if more sellers are approved.
Both local servers are ready; catalog is still three products/six linked offers.
Details and source links: `EPIC_25_CHEAPER_OFFER_DISCOVERY.md#candidate-recheck-2026-11-27`.

Docker and API processes became unavailable during that follow-up. The existing
container/volume and both sites were restarted without reseeding or migrating.
The public signing key, lost with its old process, was replaced with a random
local key stored under Windows DPAPI; public sessions may need refresh/relogin.
Accounts/passwords and reviewed catalog data were not reset. The existing
six-offer worker resumed with deferred first execution, interval 1800 seconds
and a new stop path under `%LOCALAPPDATA%\MediaEngine\local-runtime`.
Post-recovery readiness, three real public cards and baseline preservation pass.

## Cheaper Offer Discovery (2026-11-25)

The guarded one-shot discovery now scans the same six category sources using
existing parsers, shared source screening and the existing price selector.
It selected ten lower-priced candidates; nine were added unlinked to the
separate private review queue, while one lacked an exact source-rule mapping.
No product, link, decision or public source was approved or replaced. Public
scope stays three products/six offers; private state is now fifteen offers,
six links, three products, six decisions and nine pending proposals.

The original title matcher routes these candidates to **Create or link**, with
the expected existing product shown. New-account, family, invitation-link and
trial offers are not confirmed key equivalents. Source parameters and review
reasons are retained in the local discovery report. The existing 30-minute
worker still refreshes only approved identities; discovery is not periodic.

Full Pytest `1028 passed, 66 skipped`, MyPy `588`, focused source/discovery
tests `90 passed, 1 skipped`, separately unskipped PostgreSQL persistence,
concurrency/replay/rollback test, Alembic head/check, backup restore, Ruff/format
and deployment `38/38` pass. Actual review login, nine correct target IDs,
desktop/mobile cards and session reopening were verified without catalog
mutations or runtime/CSP errors. Details and captured source prices:
`EPIC_25_CHEAPER_OFFER_DISCOVERY.md`.

## Readiness Correction (2026-11-25)

The local catalog now returns HTTP `200` with `status=ok` from `/health/ready`:
the database is `ok`, migration is `head`, and repositories are `configured`.
An explicitly disabled Admin API is optional, not a failed required component.
An enabled Admin API without its key still blocks readiness. Its public
component reports its configured/disabled state and whether it is required;
the protected administrative endpoints remain authenticated.

Actual non-readiness now returns HTTP `503` with the existing sanitized
`HealthResponse` instead of a misleading HTTP 200. Both public and protected
readiness routes declare that response in OpenAPI and set
`Cache-Control: no-store`. Liveness remains independent of database readiness.

Verified against the retained local PostgreSQL catalog on port `55435` at
`0028_offer_activation_audit`. A separate verification server pointed only to
an intentionally unreachable loopback database address returned
`503 / not_ready`, retained `200` liveness, exposed no connection details and
made the existing health-checker exit 1. The healthy server made it exit 0.
No production database or actual database shutdown was used for the failure
case. Both verification servers were closed. The catalog API alone was
restarted with its exact previous configuration/signing secret; review on 8001
and the price worker continued running. No reseeding, persistence changes,
migration, dependency, catalog expansion, AI or Telegram call was introduced.

Current checks: **16 focused readiness tests**, full Pytest **987 passed, 65
skipped**, strict MyPy **583 files**, Ruff/format **2 Python files**, deployment
verification **38/38**, shared UI checks **25/25**, activation form **29/29**.
The existing Starlette/httpx warning remains unchanged. A fresh browser smoke
passed **17 checks** after restart: three cards, six source rows, individual
price observations, safe source links, GET-only requests and no runtime/CSP
errors. This is not a rerun of the earlier 160-check UI suite.

API readiness is not a claim that every marketplace is available, that the
separate worker is healthy, or that public production deployment is complete.
This version still compares a curated selection, not the cheapest offers
across an entire marketplace. Bounded discovery is now implemented as recorded
above; human review/promotion and wider coverage remain separate. New sellers
must not silently replace approved catalog links.

## Current Price Refresh

`EPIC_25_PRICE_REFRESH.md` records the new opt-in six-offer worker, guards,
operation and full verification. A separate local process now schedules the
existing pipelines every 30 minutes without expanding the catalog. The first
live batch refreshed six of six offers; the 2026-11-25 batch refreshed five.
FunPay Spotify `79355854` was absent from that retrieved listing, so its previous
`164.87 RUB` quote was retained rather than claimed fresh. Other observed quotes were
ExitLag `599/754.58`, Duolingo `50/100` and GGSEL Spotify `250 RUB`.
After those two batches there were eleven real snapshots, still exactly three
products and six offers. A later 2026-11-25 periodic execution recovered the
same Spotify FunPay ID at `161.46 RUB`, observed at `09:02:49 UTC`, and cleared
its public source-failure timestamp. No substitute offer was added; real
history continues accumulating.

Five immutable/metadata hash collections remain unchanged. Full Pytest is
`956 passed, 65 skipped`, MyPy `581` files, isolated PostgreSQL `59/59` and
real-catalog browser `151/151`; focused Ruff/format pass. This is local periodic
operation, not Windows reboot-autostart or a public production deployment.
The subsequent read-side increment now exposes each quote's own observation
time and a newer unresolved source failure. Working/preview rows share the same
style and renderer; Spotify's saved quote is explicitly labelled, with a
comparison warning. Product update time alone does not prove both quotes fresh.
Read-side checks: full Pytest `971 passed, 65 skipped`, MyPy `582`, isolated
PostgreSQL `65/65`, renderer `25/25`, real browser `160/160` and focused
Ruff/format. No catalog metadata/audit changes or new products were made.

## Running Version

- Catalog: `http://localhost:8000/terminal`.
- Original review cabinet: `http://127.0.0.1:8001/terminal/review`.
- PostgreSQL container: `mediaengine-epic25-manual-review`, bound to loopback
  port `55435`; its existing named volume retains both databases.
- Original review database: `epic23_catalog_review_epic25_manual`.
- Separate catalog database: `epic23_catalog_review_epic25_local_catalog`.
- Both databases now use revision `0028_offer_activation_audit`; the
  initial launch verification below used `0026`.

Use the distinct hostnames shown above. Cookies do not have port isolation, so
opening both independent authentication databases through the same hostname
would cause their browser-session cookies to conflict. These are separate
local environments, not a production shared-login configuration.

The catalog contains exactly these three reviewed products, all subscriptions:

| Product | GGSEL offer ID | Price at live verification |
| --- | --- | --- |
| ExitLag 1 month Key | `5077855` | `599 RUB` |
| Duolingo Super 1 Month Key | `103585387` | `50 RUB` |
| Spotify Premium Individual [1 Month] | `102361507` | `250 RUB` |

On 2026-11-24 the user explicitly approved FunPay ExitLag offer `19847269` as
a second source for the same existing ExitLag product. It is now published at
`754.58 RUB`, alongside the saved GGSEL `599.00 RUB` quote, with `price_only`
status and a `155.58 RUB` difference. At that first-pair release the catalog had
three products and four offers, not a fourth product. See
`EPIC_25_FIRST_MARKETPLACE_COMPARISON.md` for restored-backup rehearsal,
audit/replay and the source-rate-limit caveat.

The user then explicitly approved Spotify FunPay `79355854`. Its price decreased
from `164.83` to `164.33 RUB` before publication; it is now selected beside the
saved GGSEL `250.00 RUB` quote, with an `85.67 RUB` price-only difference. The
Spotify-step catalog had three products and five offers: two each for ExitLag
and Spotify, one for Duolingo. Restored-backup rehearsal, exact fresh-process
replay and eight original-table checksum checks passed; browser acceptance is `141/141`.

The separately approved Duolingo FunPay `82381719` is now published at `100 RUB`
beside saved GGSEL `50 RUB`, with a `50 RUB` price-only difference. Its original
title identifies invitation-link delivery, not a key. The current catalog has
exactly three products and six offers: GGSEL plus FunPay for each service.
Restored-backup rehearsal, fresh-process API/release replay and eight original
table checks pass; latest browser acceptance is `151/151`. Contradictory-duration
alternatives were not published. This is not a new GGSEL refresh or profit claim.

No longer-duration products, Minecraft launch products, unreviewed canonical
products, invented discounts or unapproved marketplace offers were added.

## Transfer Evidence

The current GGSEL category snapshots contained `85`, `29` and `412` items.
Their exact monthly candidate counts were `20`, `1` and `14`. All three reviewed
IDs were still available and each outbound URL returned HTTP `200`.

Fresh offers were fetched through the existing services, matched to the exact
reviewed identities and source fingerprints, and saved only in the separate
target with their source integrations/rules. No source offer or review decision
was rewritten. Local reviewer credentials were initialized by the existing
local-only seed helper, not copied from the review database.

The existing `CatalogPromotionReleaseService` produced a ready preview with
three products, three links and six required mutations. It applied the exact
target-bound approval through the existing atomic importer and immutable audit.

```text
Manifest digest: 762cbff5893f6201c7ee949fe28dae332556dcdeee14a052fe3cb0e647b4bc96
Promotion action: 6faaccb3-805f-409f-beaf-81453b2077b1
Idempotency key: epic25-local-release-20261122
Postflight: no_changes
Products: 3
Links: 3
```

A second process returned the same action with `replayed=True`. Source offers,
products, original decisions and admin-audit checksums were unchanged.

The pre-import target backup was restored successfully to a separate disposable
database: three fresh offers, zero products and zero admin actions. The backup
is retained outside Git as an OS-local temporary artifact. The restore-check
database was removed; the real source/target databases and volume were retained.

This local operation used the existing application release service, not the
production CLI. No production backup/monitoring attestation was fabricated,
and no production guard was disabled. Local liveness/readiness returned HTTP
`200`; application logs were available. A production monitoring stack is not
claimed to be commissioned.

## Presentation And Acceptance

Three original service images now come from attributed official sources and
are served locally through the existing asset allowlist. Verified hub codes,
not guesses from product titles, select the imagery. Original reviewed names
remain unchanged. Unknown identities retain the neutral placeholder.

The three hub buttons lead to their existing subscription sections. Catalog
spacing was tightened so the first cards remain above the desktop fold after
the hub row becomes visible. Header styling and cabinet design are unchanged.
The live banner no longer describes this subscription catalog as only games.

The opt-in three-product mode of the existing browser verifier checks the exact
upper bound, no hidden extra page, all three service hubs, each subscription
section and its one product, original names/source links, local images and
unknown-identity fallback.

```powershell
$env:TERMINAL_PREVIEW_URL = 'http://localhost:8000'
$env:TERMINAL_CDP_URL = 'http://127.0.0.1:9224'
$env:EPIC25_THREE_PRODUCT_ACCEPTANCE = '1'
node scripts/verify_terminal_preview_browser.mjs
```

Results:

- Browser: `127` checks passed, including desktop, mobile, keyboard, actual
  200% zoom, empty/error/offline recovery and safe outbound links. All
  application requests were GET; no runtime/CSP errors were observed.
- Desktop catalog, mobile catalog and product screenshots were inspected.
- The initial pre-change browser run timed out while waiting for a preview
  animation; a repeat passed `111` baseline checks. Subsequent checks exposed
  the missing service images and below-fold cards and caught an obsolete
  artwork expectation. The final expanded run passes after those fixes; it
  accepts the official Spotify image's original `939 x 940` dimensions inside
  a square `object-fit: contain` frame without editing the logo.
- Full Pytest: `793 passed, 65 skipped`. Guarded skips are not claimed passed.
  The existing Starlette/httpx TestClient warning remains unchanged.
- Strict MyPy including Alembic: `562` files passed.
- Changed-file Ruff/format and Node syntax checks passed.
- Target Alembic upgrade/current/check passed without schema drift.

## Restart

### Repeatable Windows Launch (2026-12-08)

With the two existing connection URLs supplied locally (not committed), run:

```powershell
$env:EPIC25_PRICE_REFRESH_DATABASE_URL = '<existing loopback public catalog URL>'
$env:EPIC25_CANDIDATE_REVIEW_DATABASE_URL = '<existing loopback private review URL>'
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/start_local_catalog.ps1 -OpenBrowser
```

Execution-policy bypass applies only to that child PowerShell process; no
machine/user policy is modified. The launcher validates the exact retained
database names and port 55435 before startup, starts Docker Desktop if needed,
and starts only the retained PostgreSQL container. It never creates a volume,
database, migration, seed, account, approval or marketplace request. It checks
both internal PostgreSQL readiness and its Windows TCP port. Occupied/unhealthy
API ports are reported, not killed. Running ready APIs and the encrypted public
signing key are preserved on repeated launch. Environment overrides are restored
in the caller. Telegram delivery is disabled in newly started API processes.

On this machine, issuing `docker start` on an already running container caused
its Windows port mapping to disappear. The launcher now inspects running state
first and avoids that operation. The retained container was restarted once to
restore the port; data were not recreated. Existing APIs recovered normally.
If the TCP check fails later, restart only the retained container and rerun.

Verified: both APIs ready, repeat invocation retains listener PIDs and encrypted
key hash, real public API returns three products/two offers each. Full Pytest
passes `1028 passed, 66 skipped` with a fresh dedicated temporary directory and
cache disabled; the initial run hit eight existing OS-temp permission errors.
MyPy passes `588` files. No Python application source changed; Ruff is not a
PowerShell checker. The pre-existing Starlette/httpx warning remains.

This command deliberately does not start price polling: run the existing
guarded `scripts/run_epic25_price_refresh.py` separately when live refresh is
desired. No live refresh, new seller publication, price guarantee or reboot
autostart is claimed by this startup verification. The November candidate
prices remain historical, pending fresh source evidence and explicit approval.

Do not recreate, reseed or drop the source database to restart the site. Start
Docker Desktop if necessary and start the existing PostgreSQL container. Supply
the local target connection URL through `DATABASE_URL`, keep administration
disabled, and reuse the same local access-token secret for session continuity:

```powershell
docker start mediaengine-epic25-manual-review
$env:DATABASE_URL = '<existing local catalog asyncpg URL>'
$env:ADMIN_API_ENABLED = 'false'
$env:ADMIN_API_DOCS_ENABLED = 'false'
$sealed = Join-Path $env:LOCALAPPDATA 'MediaEngine\local-runtime\catalog-auth-secret.dpapi'
$secure = ConvertTo-SecureString ([IO.File]::ReadAllText($sealed))
$credential = [PSCredential]::new('local-runtime', $secure)
$env:AUTH_ACCESS_TOKEN_SECRET = $credential.GetNetworkCredential().Password
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

The encrypted local key was created during the 2026-11-27 process recovery; reuse
it on the same Windows user/machine rather than replacing it on every restart.
Do not print/copy its decrypted value into Git or logs. Connection credentials,
the encrypted local secret and backups are deliberately not committed to Git.

## Boundary

The all-regions policy now has a persisted optional activation profile and a
shared comparator guard. Legacy rows remain unknown; a multi-offer comparison
with unknown conditions can now return a marked public `price_only` minimum
after the user's 2026-11-24 simplification. Known different conditions still
block the common minimum; the strict comparator default remains unchanged.
Single-offer prices and the three-product catalog remain unchanged. See
`EPIC_25_ACTIVATION_COMPARABILITY.md` for the comparison guard and
`EPIC_25_ACTIVATION_REVIEW.md` for the implemented human review form. Automatic
source mapping, condition-aware transfer and public variant-selection UI remain
unfinished. No real condition profile was confirmed during verification.
Seller replies are optional research rather than a release blocker for this
curated first version. No new/unlinked offer is thereby approved or promoted.

The first local three-product catalog is available for user acceptance. This
does not mean the whole long-term MediaEngine roadmap or public launch is done.
GGSEL covers all three products; FunPay additionally covers the explicitly
approved ExitLag, Spotify and Duolingo pairs. Playerok remains empty for this
assortment. Price differences describe the saved curated selection, not net
profit or a marketplace-wide minimum. Price history now contains real
observations from the bounded refresh; old history was not fabricated. The web
launcher itself does not start ingestion: the separately launched price-refresh
process does. Refresh in the browser rereads persisted data, not marketplaces.
Public delivery-method filtering,
public asset-use approval,
VDS deployment, production monitoring and live Telegram delivery remain outside
this local acceptance boundary. No external AI or Telegram call was made.

First-version delivery is web-only. A local cookie-import agent, downloadable
application and customer self-hosting feature were deferred by the user. Local
development/acceptance URLs above do not imply those features are being built.
