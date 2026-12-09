# Prompt-84
- [x] Browser client uses api.sunrich.in via a durable Vite alias; cached/RPC media and server-signed storage links normalized, with keys and database unchanged.
- [x] Removed old browser hostname/config/test literals; kept Android site URL and existing wildcard, documented regeneration and no-new-APK requirement in docs/CUSTOM-SUPABASE-DOMAIN.md. Generated .env remains unused by the owned browser client.
- [x] All 295 tests pass, preview build OK. Fresh reviewer PIN login → Home verified at 390px; 16 images loaded, realtime host api.sunrich.in, no browser errors or default-domain requests. Legacy launch-cache reload migrated to api.sunrich.in. No sample records created; not published; physical Android not checked.

# Prompt-82
- [x] Real white AQUA wordmark on login and cold launch at 180px, settings-driven logo preference and regular-logo white filter; image fallback instead of typed branding. Shared Logo and invoice fallback checked in code; About/offline icons preserved.
- [x] Full count × volume helper shared by Home/category/search cards, product/details/placeholder, cart/review, reorder, quote/free/order lines, invoice/print/share summaries. Read each display path and data reader; catalogue/order/RPC data remains unchanged. Missing details omitted, known jar volume retained; no migrations, settled-record writes, permission/settings changes, or sample orders created.
- [x] Fresh reviewer PIN login → Home → product → add to local cart → review verified without sending an order. Login/Home/product/cart in English/Hindi/Marathi at 360/390/412/768: no horizontal overflow; launch verified before scripts. 292 tests pass; build OK; reported utils.ts ReactNode assignment absent (standard cn helper). All content-route metadata inspected.
- [ ] Live rate/order/bill screen read-back: reviewer account has no orders or bills; requires an existing accessible quote/bill. Their rendering code and helper rules are checked, but database-function definitions and physical Android are not verified. Not published (not requested).

# Prompt-81
- [x] Compact order cards without item names; localized item/pack totals and quoted amount; counted 14px filters with overflow fade. No migrations or login changes.
- [x] Reviewer PIN login passed. Signed-in sales access to Growth order MFOR/26-27/00001: six items/six packs/₹570, Done/All counts and order tap read-back verified. English/Hindi/Marathi at 360/390/412/768: no page overflow. 281 tests passed; preview build OK; no orders/payments created. Not published; physical Android not checked.

# Prompt-70
- [x] Prices removed from Home/category/product/cart bar; "Price on request" gone; any product can be added.
- [x] Step flow cart → mode → address → date → note → review → request_quote → success; tested as 9999900000 (MFOR/26-27/00006, 00007) and salesman 9999900003 for Demo Retailer (00008, "Order by salesman").
- [x] Status-driven order page, notes (tested), reject sheet, requote, payment section, tracking/parts; Orders tab chips/badge; Offers page; Help & Tickets (TKT-00001 created for 00007); push order_id opens order.
- [ ] Rate-sent → approve → UPI "TEST123" → payment check, and reject sheet — waits on Sunrich sending a rate from Command Center.
- [ ] Physical Android checks (UPI auto-UTR, push tap).

# Prompt-67
- [x] Fast 4G + 4× CPU throttle, 394×674 Chromium: store selection → first usable Home 28.135s before / 6.453s after; Orders title 1.071s / 0.638s; Khata title 0.488s / 0.686s. Cached repeated Orders 0.629–0.962s; Khata 0.548–0.613s. Product opens 0.867–1.300s after; no comparable before product timing. Cold login usable 5.181s before / 4.584s after. Development-preview single runs, not physical Android or production benchmarks; Home target not reached.
- [x] Same-session sales checks no longer clear the store bar; body safe-area duplicate removed; fixed 4:3 banner and image dimensions, readable location pill. No SQL.
- [x] 60-second query/read freshness, ten-minute persisted screen copies, in-flight deduplication, parallel sales/profile and orders/invoice requests, lightweight Home/Khata/Orders polling; full catalogue only on explicit refresh/resume. Home unsplit, other routes split through TanStack. Storage renditions request 400px products / 1080px banners with original fallback.
- [x] 246 tests passed; build OK; two-minute signed-in Demo Distributor Home sampled 1175 times: hero top 40px, height 295.5px, store bar 40px, gap 0, skeleton count 0; polling and focus refetch observed, no browser errors. Current reported main.tsx file is absent.
- [ ] Physical Android verification and production target measurements — requires installed phone and published changes; not published because not requested.

# Prompt-66
- [x] Customer-first PIN/staff fallback, staff OTP identity and session recording before sales validation/store routing; no SQL. Bounce caused by customer-only profile rejection before staff PIN RPC and registration racing record_login.
- [x] Shared foreground/resume/network refresh; priority screens poll every 30 seconds with background pause; list pull refresh, action signals and approval transition.
- [x] Distributor delivery flag gates bell/list/count. 240 tests passed, 43 focused tests rerun, build OK. Real demo salesman login, store picker, Home/cart/checkout, order MFOR/26-27/00003 (₹120) placed and read back, logout; customer login and disabled bell → notifications verified. Home 360/390/412, no overflow/errors; focus and network refresh verified.
- [ ] Real staff-without-sales refusal and OTP — no supplied non-sales test account or real OTP.
- [ ] Live approval transition and Android resume/background hardware checks — requires pending account status change and installed phone; rule/hook tests cover refresh and permission behavior. Not published (not requested in Prompt-66).

# Prompt-65
- [x] Registration always shows active types, disables closed types, retains forms, and supports step/back controls and closed-type rejection.
- [x] Bottom navigation excludes Inbox; distributor Home bell preserves its list and count; pending approval opens submitted details/support only.
- [x] Sales controls require a successful current-session sales_whoami response, refreshed on resume; errors hide controls. No SQL.
- [x] 230 tests passed; 20 focused tests rerun after final changes; build OK. Public login checked at 360/390/412 with no overflow or runtime errors. Reported utils.ts assignment absent (standard cn helper).
- [ ] Real customer/salesman and Android hardware-back verification — external unmanaged session and installed phone unavailable.

# Prompt-62
- [x] Audited existing offers, quote/free lines/hints, split names, saved orders and monthly benefits; product boxes now include server minimum quantity, slab tiers and expiry. No SQL; reported NotFound.tsx path absent and cn is a defined function.
- [x] 217 tests passed; build OK. Login and mounted sample quote/product-rule controls checked at 360/390/412 in English/Hindi/Marathi; no overflow or runtime errors, +4 adds exactly four. Read-only inspection confirms customer EXECUTE on my_schemes/quote_my_order and own-order SELECT policies; no blocked inspection. Basic security scan complete, five informational findings, no critical findings; request publication after commit.
- [ ] Real customer end-to-end verification — external unmanaged Supabase session unavailable.
- [ ] Android PDF/WhatsApp sharing — requires installed APK and phone.

# Prompt-61
- [x] Audited existing offers, product badges, server quote/free lines/hints, split names, order history and benefits. Added localized replacement-type labels, compact badges, RPC gift/combo products and server free_value breakdown; no SQL.
- [x] 217 tests passed; corrected test fixture type and reran 11 scheme tests; build OK. Login plus mounted quote/free/hint/bill/split controls checked at 360/390/412 in en/hi/mr, no overflow or runtime errors; +4 requested exactly four packs.
- [x] Read-only inspection confirmed my_schemes, quote_my_order, orders/order_lines policies and replacement type; no blocked inspection. All content routes have metadata (balance/order are redirects only). Basic security scan complete, no critical findings. Request publication after commit.
- [ ] Real customer offers → product → cart → checkout/order/report read-back — external unmanaged Supabase session unavailable; mounted sample controls are not signed-in end-to-end verification.
- [ ] Android PDF/WhatsApp sharing — requires installed APK and phone.

# Prompt-60
- [x] Offers row/sheet and product badges/rules in English/Hindi/Marathi.
- [x] Server quote discounts/free rows/hints/bill and exact names from split[].
- [x] Saved-order scheme details and monthly benefits report/PDF/share; free gifts excluded from paid reorders.
- [x] 211 full-suite tests and 3 additional quote-control tests passed; public login checked at 360/390/412; basic security scan no critical findings; request publication after commit. No SQL.
- [ ] Signed-in offers/cart/reports and exact read access — external unmanaged session unavailable; Supabase read_query inspection refused with expired connector authentication. Reconnect Supabase to inspect my_schemes, quote_my_order and orders/order_lines.
- [ ] Real Android WhatsApp/PDF sharing — installed APK/phone required.

# Prompt-59
- [x] Customer-only monthly, product and payment reports with PDF/share; localized canvas PDF checked (32KB).
- [x] Credit/debit note passbook details and download; preserve statement balances.
- [x] Checkout preview grouped by quoted firm and fulfiller, same backend rounding.
- [x] Remembered order status/date/search filters.
- [x] 206 tests pass, build OK; public login checked at 360/390/412 without overflow/errors; security scan complete, no critical findings. Request publication after commit.
- [x] Exact distributor names now displayed directly from quote_my_order split[].distributor_name and firm_name per Prompt-60; customer read-back still requires a session.
- [ ] Signed-in report, note, order filters and checkout screen verification — external unmanaged Supabase session unavailable.
- [ ] Real Android signed-link download and WhatsApp sharing — requires an installed APK and phone.

# Prompt-57
- [x] Shared content-sized mobile/OTP/PIN card; remaining-height photo. Mobile and PIN verified at all three sizes with simulated keyboard resizing.
- [x] New favicon, 192/512 install icons, safe-zone maskable 512, apple-touch 180, About/offline and app/product sharing images; white photo logo preserved. Removed unused launch-logo.webp; retained historical CDN assets used by earlier deployments.
- [x] 199 tests passed; metadata audit and build OK; no SQL. Request publication after commit.
- [ ] Real Android keyboard, OTP screen and signed-in About checks — no Android device or external Supabase customer session available.

# Prompt-56
- [x] Cached launch/login logo and tagline settings; all four default true.
- [x] Visible quantity cursor and keyboard-safe light pages/sheets; avoid subtracting keyboard height twice.
- [x] Friendly localized payment report reasons with UTR retained after rejection.
- [x] Login at 360/390/412; light html/body and no horizontal overflow. Publication requested after final tests/commit.
- [ ] Real signed-in Home/cart/payment and Android keyboard checks — external unmanaged Supabase session unavailable; isolated browser control mounting failed. UTR retention covered by component regression test.

# Prompt-55
- [x] Private statement PDF links, native download/share, web download and error handling; reuse customer-docs with verified customer-scoped upload.
- [x] External map handoff everywhere; offline inline logo.
- [x] Detailed order cards, bill/payment balances, ratings moved from Home.
- [x] Address RPC diagnosis: ca_mobile requires +91; normalize receiver, retain optional landmark and confirmed pin; expose exact future RPC errors.
- [x] Permission-aware location, GPS/app settings and automatic retry.
- [x] 186 tests; login/offline at 360/390/412, build OK. Publication requested after commit.
- [ ] Signed-in statement/address/order checks — external Supabase customer session unavailable.
- [ ] Installed-APK downloads/share/Maps/location and offline page — requires rebuilt APK and Android phone; Maps requires authorized deployed origin.

# Prompt-19 roadmap — 15 tasks

## Prompt-47 — native UPI proxy and pickup totals
- [x] Register UPI synchronously; whole-src audit found no other async plugin proxy returns.
- [x] Success header/payment/proof share persisted totals; detail/tracking already use stored totals, payment now matches. 39 targeted tests pass (₹110 pickup / ₹120 delivery regression).
- [x] Signed-in Account diagnostic Copy, Android fallback buttons/QR and real-order detail → success persisted-total read-back verified; no orders/payments created.
- [x] Publication requested for https://user.sunrich.in after checks; deployment completion unconfirmed.
- [ ] Real installed-APK UPI handoff and reported pickup order — need a phone and the affected customer session.

## Prompt-45 / Prompt-46 — UPI launch repair
- [x] Fix launch errors, two-second warning, WebView handoff and Android app-discovery fallback; preserve QR/UPI ID.
- [x] Add hidden Account version long-press diagnostic and copy; verified signed-in through QA PIN login.
- [x] UPI regression tests (19 passing); signed-in diagnostic Copy and Android-UA Khata buttons/QR verified, no payment submitted; security check complete.
- [x] Publication requested for https://user.sunrich.in; deployment completion not confirmed.
- [ ] Actual installed-APK app handoff — requires a real phone; no orders/payments created during verification.

Constraint: existing DB tables/RPCs/buckets only. No schema/policy changes.

- [x] 1. PIN save fix — auth flow order (verifyOtp → record_login → Set PIN), exact errors, user_devices read-back, PIN login stays on check_pin service role. Live test with minted session.
- [x] 2. Pincode autofill (postalpincode.in) + always-saved State field in registration details (p_state already in start_registration).
- [x] 3. "Ask a question" screen → customer_raise_query; topic chips; attachment attempt (storage policy only allows uploads when the customer can edit / query open — surface exact error and still send the query without the file).
- [x] 4. About drawer: privacy/terms links, version, Made by Growth Story. Delete-my-account flow → customer_raise_query('Delete my account', …, 'account_deletion') → message → logout.
- [x] 5. Home from DB: app_hero, app_home_sections order, product_categories, app_banners (active/date-window/customer-type, link_type routing), popular = my_catalogue is_popular. Delete src/data/homeContent.ts (+ sampleProducts already gone; brands.ts if unused).
- [x] 6. Order tab = full catalogue: sticky chips, 2-col grid, sort (popular / price asc / price desc), result count.
- [x] 7. Price rules: your price bold, MRP strike + Save ₹X, jar deposit line, price null → Price on request/no add, can_order false → disabled "Ordering opens after approval".
- [x] 8. Product detail /product/$id: gallery+placeholders, price block, min/max stepper, favourite heart, sticky add, "You may also like".
- [x] 9. Search on Home+Order over name/name_hi/name_mr/code/pack; recent 5 (localStorage); no-results + Ask Sunrich link.
- [x] 10. Cart fresh prices from my_catalogue; "Price updated" notices; min/max enforcement; bulk threshold note; items total + jar deposit + free delivery + grand total; checkout "Coming soon"; remove missing items with notice.
- [x] 11. Favourites: toggle_favourite optimistic with rollback; favourites row on Home.
- [x] 12. Skeletons, empty states, error+Retry, lazy fade-in images.
- [x] 13. Offline banner; cached catalogue read-only; disable Get OTP/Submit/Send/Save/Add while offline.
- [x] 14. Swipe-down + back-button close for sheets; pull-to-refresh Home/Order/Queries; Home header city from customer address (already dynamic).
- [x] 15. QA at 360/390/768 × en/hi/mr via Playwright with a real customer session; fix and list.
      - Live verified (real sessions, real DB): OTP login, Set PIN + user_devices row, PIN login via check_pin on trusted device, registration type → details with pincode 413512 → City "Latur" / State "Maharashtra" autofill, Home hero/banners/categories/popular prices + deposit line, search, product detail (sticky add above nav), cart, Order sort price low–high, favourites toggle + row, ask-question flow, About + delete-account dialogs, offline banner, Hindi/Marathi screens, 360/390/768 layouts. Test question row deleted afterwards.
      - Fixed during QA: sticky add-to-cart bar on /product/$id sat under the bottom nav (unclippable) → moved above it; /auth signed-in redirect raced past the Set PIN screen on new devices → skipped by an in-flow sessionStorage guard; offline guards added to auth/queries/cart/registration/account; ProductCard image fallback; Home no-results Ask-Sunrich CTA; pull-to-refresh now reads window scroll; queries.ask fetches registration in an effect.
      - Public screens verified at 360/390/768 in en/hi/mr. Live authenticated customer + PIN runs scheduled behind the OTP rate-limit window (background jobs qa3.py / qa_pin.py).

# Prompt-20 roadmap — orders, tracking, payments, distributor inbox

Constraint: existing DB tables/RPCs only. No schema/policy changes.

- [x] 1. Checkout (/checkout): address + map, date/slot, new-jars stepper, quote via quote_my_order, COD/credit line, place via place_my_order.
- [x] 2. Order success (/order-success): split-order cards, Track order link (parts passed via sessionStorage).
- [x] 3. My orders (/track): status-group filters with counts, polling + pull-to-refresh, items summary, chips.
- [x] 4. Order detail (/track/$id): timeline from order_status_history, lines, address + map, cancel with reason sheet, reorder, help link.
- [x] 5. Payments (/payments): credit_status gauge, unpaid ledger by outstanding (grand_total − amount_paid) with due-date overdue chip; COD customers see pay-on-delivery + delivered history.
- [x] 6. Distributor Inbox (/inbox): New/To deliver/Done tabs, accept/reject with reason, mark delivered, map, distributor_respond/distributor_mark_delivered. No distributor fixture exists — flows unit-tested (inboxGroup), not live E2E.
- [x] 7. Order-update bell on Home (hasOrderUpdates + markOrdersSeen, 60s poll, badge).
- [x] 8. Responsive + multilingual QA at 360/390/768 × en/hi/mr — live E2E passed (real OTP sign-in): place → success → detail timeline → cancel with reason → list filters → payments → bell (dot + tap → /track) → hi/mr headers → no horizontal scroll at 360/768. Test orders 00001–00005 cancelled afterwards with a QA note.

Fixes during this task: ORDER_SELECT now includes customer_id (own-order filter worked against undefined before); /track restructured into layout + track.index + track.$id (detail previously rendered the list because /track/$id nests under /track); order-format.ts shared helpers; OrderDto gained paidAmount/paymentStatus.

# Prompt-21 roadmap

- [x] 1. PIN survives logout: device id cookie backup + console log, last mobile saved only from a valid number, server-side trusted-device check in verifyOtp, device_not_trusted message + console diagnostics.
- [x] 2. Loading feedback: water-drop startup loader, PIN wave/shake/tick, OTP-sent toast, button spinners, slow-load notice, reduced motion.
- [x] 3. Form errors: scroll to first error, field errors on Ask, exact server messages (registration, ask, checkout, profile name, delete account, replies).
- [x] 4. Bills · Payments · Statement tabs + GST invoice screen with UPI QR and share. Not live-verified: no invoices/receipts exist yet.
- [x] 5. Inbox: waiting timer (amber ≥60 min), vibrate on new order, area + number. Not live-verified: no distributor account.
- [ ] 6. Ask attachments — code fixed (upload failure no longer silently drops the file); live photo/PDF retest blocked: database connection expired.
- [ ] 7. Signed-in screen QA at 360/390/768 — blocked for the same reason.

## Prompt-22
- [x] Catalogue by Command Center category order, sections on Shop
- [x] Product card redesign (+ detail/cart price style)
- [x] Demo account (code done) — blocked: no profile has is_demo set in the database yet
- [ ] Live re-test of Ask attachments + 360/390/768 en/hi/mr — blocked: needs working demo login
- [x] Speed: 5-min catalogue cache, lazy cropper (maps already lazy); Home timing not measured (no sign-in)
- [x] Bottom nav Home · Shop · Orders · Account, live order card, Orders badge

## Prompt-23
- [x] 1 No bundled product/banner photos (placeholders only)  - [x] 2 Category chips from Command Center
- [x] 3 App settings (days, slots, min order, notes, cancel)  - [x] 4 Saved addresses + order address
- [x] 5 Order again  - [x] 6 Delivery rating  - [x] 7 Jar balance  - [x] 8 Help/About/Legal/Delete
- [x] 9 Location disclosure  - [x] 10 Android shell config (native build itself is done by the owner)
- [x] 11–13 Offline/errors, image sizes, en/hi/mr  - [x] 14 Demo QA at 360/390 (768 not re-checked)

# Prompt-25 — 18-task go-live table (final)

Constraint kept: existing DB tables/RPCs/RLS only — no schema, policy or function changes.

- [x] 1  Query status labels + Account-tab unread dot (answered = Waiting for reply, open = Sunrich replied, closed = Closed).
- [x] 2  Delivery slots localized (name_hi/name_mr fallback English) via localSlot/SlotText; canonical English slot stored.
- [x] 3  Real delete-account request sent live from QA Home → appears in Help & queries as "Delete my account — Waiting for reply" (2 copies exist, QA records kept).
- [x] 4  Order detail: delivery OTP card (dispatched + otp present), delivered-vs-ordered lines, POD section, pickup pass. NOTE: trip_stops/delivery_lines RLS blocks customers (ts_read→trips_read allows only drivers/dispatch), so proof data renders only if Sunrich grants customers read access — code is live and correct.
- [x] 5  Invoice view + Share + Download PDF + WhatsApp, verified live on MFTI/26-27/00002 (₹865, GST breakdown, amount in words).
- [x] 6  Pickup pass verified live on MFO/26-27/00015: QR of order no, "Show this at the gate", pickup date, plant address + map link, vehicle field.
- [x] 7  Balance card on Account + /balance full screen (outstanding, credit limit/available per firm, next due).
- [x] 8  Ledger date filters + running entries; tap invoice opens it.
- [x] 9  Statement PDF download/share (customer_statement).
- [x] 10 "I have paid" → customer_raise_query(context payment); reported payments shown in ledger.
- [x] 11 Notifications feed (orders/invoices/queries, newest first, per-device seen marker, deep taps); no cross-customer leak (checked).
- [x] 12 Push prep: consent sheet after first order → system permission → save_my_push_token; refresh on login/language change. Untestable in browser (native only).
- [x] 13 Logged-in phones via my_devices/revoke_my_device.
- [x] 14 Public /privacy /terms /delete-account from public_app_info, placeholders replaced, language switch; cold-load in Hindi verified.
- [x] 15 AppGate: min/latest version + maintenance from public_app_info.
- [x] 16 docs/PLAY_STORE.md + docs/ANDROID.md, version single source (src/lib/version.ts), assets icon/splash SVGs, /order/$id deep-link route + appUrlOpen (manifest registration documented for the Android build).
- [x] 17 Accessibility: 44px+ touch areas (invisible hit-area expansion on compact steppers), 130% font-size sweep at 360px — no overflow on 7 screens, aria-labels on icon-only controls.
- [x] 18 QA matrix: 99 page checks across 360/390/768 × en/hi/mr — 0 overflow, 0 missing keys; live signed-in checks for orders/invoices/pickup/balance/notifications/devices/queries.

Untested / blocked: real Android push (needs google-services.json + build), POD + delivered-vs-ordered display (DB RLS blocks customer reads), delivery OTP card (no dispatched order with an OTP in data), vehicle-number save (no QA write), camera capture (needs a device).

# Prompt-26 — payments at checkout + delivery time + proof

Constraint kept: existing DB tables/RPCs/RLS only (orders.payment_method, submit_payment_proof, order_payment_hold, set_order_payment_method, payment_proofs, firms upi/bank fields, trip_stops now customer-readable).

- [x] 1 Checkout "How will you pay?" chips (credit only when limit>0 & not blocked, pre-selected) → set_order_payment_method after placement.
- [x] 2 Order success per-order UPI QR (uploaded QR or generated from upi_id) + "Pay with UPI app" + "I've paid" (12-digit UTR and/or screenshot) → submit_payment_proof; per-firm payment when a checkout splits.
- [x] 3 Bank transfer: firm bank details with copy buttons + UTR/screenshot proof.
- [x] 4 Cheque/cash: "give it to the delivery person" note, no proof.
- [x] 5 Order status: payment-hold "checking your payment" line, rejected-proof red note + reason + Send again, verified green "Payment received".
- [x] 6 Delivery time one-liner from release_batch_at/released_at/express. Live-verified with QA data (set then reverted): 00019 batch 31 Oct 10:00 UTC → "Leaves tomorrow 10:00"; 00017 batch 30 Oct 23:00 UTC → "Leaves in today's 23:00 dispatch"; released orders show "Dispatching now" (unit-tested).
- [x] 7 Balance "I have paid" → submit_payment_proof; reported payments read payment_proofs with status chips.
- [x] 8 POD: signature/photo + "Verified with OTP" (otp_verified). Finished: POD files land in the staff-only `operations` bucket, so the browser could not sign URLs — new `pod.functions.ts` `getPodUrls` (server fn) verifies the caller's order via RLS, then signs photo/signature with the service role; delivery.ts uses it with the client-side fallback. Live-verified with QA data (set then reverted): signature + photo rendered from signed URLs and "Verified with OTP" chip shown on order 00016 (English + Hindi).
- [x] 9 Status word "Placed" everywhere (no "Received").
- [x] 10 QA: 9999900001/03 PIN 1234 at 360/390/768 × en/hi/mr — credit order (no payment step, method saved `credit`), UPI order with UTR+screenshot → "Checking your payment", bank transfer (SBI details + copy, UTR-only proof), cash note, My payments list (chips), Balance "I have paid" proof, delivered-order POD. Live-verified notes:
      - Firms.upi_id / upi_qr_path are EMPTY in the database → UPI step shows "payment details will be shared" + "I've paid" (UTR/screenshot still works). QR appears automatically once Sunrich fills the firm's UPI ID / uploads a QR image — data entry, no code change.
      - POD renders delivered time; "Verified with OTP" chip needs a trip stop with otp_verified=true (all current data is false); signature/photo need POD capture on a real delivery.
      - 5 test orders (00027–00031) auto-approved before the in-app cancel window → cancelled by database update with note "Prompt-26 QA — cancel (test order)"; 3 payment proofs kept as QA records.
      - Screenshot uploads go to <customer_id>/queries/… (the only customer-writable prefix in customer-docs policy); submit_payment_proof accepts it.
      - "Pay with UPI app" handoff to GPay/PhonePe needs a real phone — not testable here.

## Prompt-27 — checkout / order-placed redesign
- [x] Payment list rows, order-placed screen, UPI & bank cards, friendly dates, pay-later from order, Pay now in My Orders, Home reminder

## Prompt-28 — brand adoption, login redesign, Maps (in progress)
- [x] Brand: uploaded navy/white logos + app icon + splash (Lovable Assets); favicon/192/512 icons + web manifest; navy/aqua retheme, Plus Jakarta Sans headings, brand Logo component, BottleLoader.
- [x] Login redesign: water-wave navy backdrop, language pill, bottom-sheet OTP/PIN, water-fill OTP/PIN boxes, clipboard OTP offer, resend timer, localized tagline (per-language from public_app_info), welcome-by-name for trusted devices, secure-note.
- [x] Fixed: welcome title showed literal `{{name}}` when the device is not trusted (added welcomeTitlePlain fallback); tagline now follows the language pill live (useLang subscribes to languageChanged).
- [x] Part 0 audit: signed in as QA Retailer (9999900001 PIN 1234) and screenshotted home/product/cart/checkout/track/account/payments/balance/notifications/queries/devices/addresses/inbox — all consistent, no page errors.
- [ ] Google Maps/Places: BLOCKED — needs `GOOGLE_MAPS_API_KEY` secret (server-side only). Add via the key field when asked; plumbing designed but not wired.
- [ ] Remaining Part 3 polish: registration screen review; final en/hi/mr 360/390/768 pass on changed screens.

## Prompt-4419 — PART 4 Google Maps + PART 3 redesign
- [x] `maps.functions.ts`: server-side Google calls (Places autocomplete, place details, geocode, reverse geocode, static map as data URI) — GOOGLE_MAPS_API_KEY never reaches the browser.
- [x] `MapPreview` rewritten to a server-fetched static map (no Leaflet); used in checkout, AddressSheet, track detail, inbox. Leaflet + @types/leaflet removed.
- [x] `PlaceSearch` app-owned autocomplete dropdown (debounce 350 ms, session tokens, stale-response guard) in LocationPicker (checkout new address, addresses, registration).
- [x] track.$id "Open in Google Maps" deep link (key-free). 5 new tests in maps.test.ts (68 total).
- [!] BLOCKED on key config (verified live): Places API (New) → 403 API_KEY_HTTP_REFERRER_BLOCKED ("Requests from referer <empty> are blocked") — key has HTTP-referrer restrictions; server calls send no referer. Also "This API is not activated on your API project" (403) — Geocoding / Maps Static (and possibly Places New) not enabled on project 182813562907. User fix in Google Cloud Console: set the key's Application restrictions to None (or IP addresses) and enable Places API (New), Geocoding API, Maps Static API.
- [x] PART 3 per-screen pass: notifications list cardified, inbox empty state cardified, useLang now syncs across instances (tagline follows language pill), welcome-title name fallback.

## request3353 — Maps moved fully to the browser
- Server-side Google calls removed; `maps.functions.ts` now only hands the website-restricted key to signed-in browsers (`getMapsBrowserKey`).
- `src/lib/gmaps.ts` (new): Maps JS loader (`loading=async`, callback, channel, language), new Places autocomplete + `toPlace()`/`fetchFields`, Maps JS Geocoder reverse geocode, browser Static Maps URL builder.
- `PlaceSearch` (Places library dropdown), `PinMap` (new, draggable pin + tap-to-move, `gm_authFailure` fallback), `MapPreview` (browser `<img>` static map, cached), `LocationPicker` (PinMap + reverse-geocoded pin address). Locale key `location.error` added (en/hi/mr). Tests rewritten (clamp/params/sameSpot/link).
- Localhost test: key rejected by referrer restriction as expected; app degrades gracefully (localized error + coordinate fallback), no page errors. Live-domain test pending publish.

## Live test results (published sunrichapp.lovable.app, after radius fix + republish)
- Pass: interactive Maps JS map with draggable/tappable pin (checkout address editor).
- Pass: new Places autocomplete dropdown — 5 suggestions for "Latur", picking moves the pin to the POI.
- Pass: Maps JS Geocoder pin → address ("CH2J+62P, Gandhi Market Rd…").
- Pass: "Open in Google Maps" deep link on order detail.
- Fail → user action: Static Maps previews (checkout/addresses/order detail/inbox) — Maps Static API is not enabled on the key's Google Cloud project; enable "Maps Static API" in Google Cloud Console, no code change needed.
- Pass: graceful degradation — localized "Couldn't load maps" message and coordinate chip when Google refuses (localhost / disabled API).

# Prompt-30 roadmap — fix & polish release

Constraint: existing DB tables/RPCs/policies/buckets only (user-managed backend). No schema changes.

- [x] 1. App start → direct login: `/` beforeLoad-redirects to `/auth`; intro screens gone. Live: visiting / lands on login.
- [x] 2. Registration map location: lat/lng+address kept in state and saved for every customer type (locationArgs in registration-validation.ts); map centred Ganj Golai + "Use my current location"; picked-address summary card with Change; required for business types. End-to-end new-registration run still unverified (needs a fresh OTP).
- [x] 3. Screen fit: PageShell (min-h-dvh, max-w-md, overflow-x-clip), safe-area on nav + cart bar, html/body overflow-x clip. No horizontal scroll live at 320/360/390/412 on home/shop/cart/account/orders.
- [x] 4. Add works on Shop + Home; price-null still addable; one shared ProductCard + shared CartBar. Live: Add → stepper −1+ and "1 pack · ₹110 · View cart" bar on Shop.
- [x] 5. Cart emptied → cart bar hides; cart page auto-redirects Home (ref-guarded). Live: Clear → Confirm → lands on /home.
- [x] 6. "All" shows every product on Home & Shop; popular-section heading always All products (no see-all toggles).
- [x] 7. Queries off Home (raised-query card removed); notifications list open queries with kind q-reply and deep-link to /queries/$id; Account tab badge. Live: raised a test query, simulated staff reply, notification appeared, tap opened the exact thread, badge read "Account · Sunrich replied" (test data cleaned up).
- [x] 8+9. Shop = sticky search + category chips (All first with counts) + flat 2-col grid; sort row/sections removed. No horizontal scroll at 320.
- [x] 10. Theme: gradients tokenized (bg-hero/bg-banner classes in styles.css); remaining text-white/bg-white are overlays on solid color/image (auth waves, banner, destructive buttons, crop overlay) — no palette drift.
- [x] 11. Extra: pending-approval full-screen route (/under-review) wired in the auth gate; skeletons/empty states, offline banner, pull-to-refresh, i18n keys verified present for all t() keys (plural forms incl.).
- [x] 12. Central friendly errors: serverMessage() maps network → errors.network, technical/RLS/HTTP → generic fallback, long raw text → fallback; wired into 16 screens. Unit-tested; wrong PIN shows "Wrong PIN. 5 tries left." live.
- [x] QA: login 9999900001 (PIN 1234) live; Add/stepper/cart bar; clear-cart redirect; query raise → notification deep-link (staff reply simulated via DB, then deleted); viewports 320/360/390/412 zero horizontal scroll; Hindi home renders in Devanagari end to end. Not live-verified: full new-number registration (needs WhatsApp OTP), pending-approval screen (no pending QA account), ask attachments photo/PDF upload, checkout payment steps (covered in Prompt-27 QA).

## Prompt-31 — no ordering without price
- [x] ProductCard (Home, Shop): price null → Add/stepper hidden, "Price on request" outline button opens the queries chat (subject "Price request: <name> (<pack>)", product chip, prefilled message, never auto-sent). Product detail shows the same button in the sticky bar.
- [x] Existing open price-request chat for the same product is reopened, not duplicated (canonical English subject match on answered/open queries).
- [x] Chat shows the product chip + "Price request" tag; queries list tags price-request subjects.
- [x] Cart: unpriced line shows "Price not available", excluded from item total/deposit, one-tap Remove, Checkout disabled until removed.
- [x] Server layer already rejects unpriced lines (_price_lines raises "No price set for <name>" before any order line is written; verified live: place_my_order → 400 "No price set for 1 Litre"); serverMessage maps it to "Some items don't have a price yet…", also used for checkout quote errors.
- [x] CC side: we don't own the Command Center app; staff can find price requests by the "Price request: …" subject prefix (context = general). CC-side tag/product chip needs the CC project.
- [x] Live QA (9999900001): price removed via price_plan_items.valid_from → Home/Shop show the button with no Add; ask page prefilled; send → chat; second tap opens the same chat; simulated staff reply → notification → opens the chat; cart unpriced line blocked checkout; unpriced API order rejected. Price row restored, test query deleted (id 503e02a5).

## Prompt-32 — UI fixes + Khata
- [x] A1 instant Login/PIN (local session read; routes split)
- [x] A2 auth fit at 320×640; safe-area on all sticky headers
- [x] A3 per-route status bar / theme-color
- [x] A4 offer cards readable (solid primary + gradient)
- [x] A5 no struck MRP on cards
- [x] A6 map preview via Maps JS (Maps Static API not enabled on key)
- [ ] Part B Khata — waiting: user runs database/20261101_khata.sql, then build screens + QA

## Prompt-33 (mobile UX)
- [x] Tab bar only on main tabs; back arrows + bottom bars on product, cart, help
- [x] Product detail: no brand, single pack line, bar shows Add only at qty 0
- [x] Profile photo crop applied (scaled crop, white fill), initials on primary
- [x] Keyboard-safe chat + Pay now
- [x] Location permission / location-off sheets with Retry and manual pin; "Location is required" hint
- [x] Pull-to-refresh on Khata, order detail, chat, help list; swipe-to-remove in cart; full-screen photo zoom; pressed state
- [x] Account: Khata card tap, one "Help & support" row
- [ ] Full 4-size × 3-language audit of every route (partly done at 360×800 English)
- [ ] Live keyboard and native Android checks (needs a real phone / new app build)

## context2989 — full layout audit + chat keyboard + app settings + rebuild notes
- [x] Audit every route at 320×640 / 360×800 / 390×844 / 412×915 × en/hi/mr (324 automated checks: 0 overflow, 0 missing keys, 0 JS errors after fixes) plus manual fixes: /auth number input overflow at 320, chat reply input at 320, ProductCard "/pack" suffix, Account name truncation, invoice load error showed a raw UUID (friendly now), order detail doubled "Delivery by Sunrich · delivery Today" wording.
- [x] Chat keyboard test at 320 and 390 (simulated keyboard): composer stays fully visible above the keyboard on both.
- [x] Location permanently refused → the sheet's Allow retry now opens the phone's App Settings (capacitor-native-settings 8.2.0); manual-pin fallback stays.
- [x] Android rebuild checklist (keyboard mode, settings plugin, back button) added to docs/APK.md.
- [x] Test data: order MFO/26-27/00070 placed through the UI and cancelled immediately; cleanup SQL saved as /mnt/documents/audit_cleanup_20261102.sql (NOT run, per instruction). Only one QA query thread exists (2855e4bf "Audit QA en") — Hindi/Marathi runs reused it.
- [x] Map picker: graceful pin/coordinate fallback in the sandbox (Google key does not authorize localhost); interactive map verified earlier on the published domain.
- [ ] Staff reply from Command Center — BLOCKED: CC app is not in this workspace; need its URL.

## task7757 — IST dates + CC chat-reply test
- [x] src/lib/ist.ts (istToday, istDayOf, istDayStart/End, istShiftDay, istMonth, IST_TZ) — Asia/Kolkata is the single source of "today" and day boundaries; date-only strings count as their own day.
- [x] Wired into: order formatting (relativeDay/shortDate/dateLabel), PaymentProofSheet, invoice display, Khata passbook/statement ranges + this/last-month chips, Pay now (paid_on default + max date), payments month filter.
- [x] src/test/ist.test.ts — 1:30 AM IST counts as that IST day; khataRange/relativeDay/shortDate cross-midnight checks. 114 tests pass, typecheck clean.
- [x] CC chat-reply test: query created in the app (313b5db4), replied from Command Center (qa@sunrich.local) → notification "Sunrich replied to your question" → tap opens the exact chat, staff bubble "QA Tester · Sunrich", composer visible with keyboard open at 320 and 390.
- [x] Cleanup SQL /mnt/documents/chat_reply_test_cleanup.sql (NOT run). Note: CC at sunrich-command-center.lovable.app, admin login is under "Admin login with email".

## input9039 (Prompt-35) — full app redesign
- [x] 1 Cart + 2-step checkout + UPI app intents + "Payment ho gaya?" sheet + order-success
- [x] 2 Khata ledger by date, reject reason + Send again, Pay now
- [x] 3 Orders single list; Track: big map, live truck pin + km (needs my_order_truck SQL), timeline with times, pay card, items with photos
- [x] 4 Home banner carousel (per-banner seconds), smart card, saved-copy instant open
- [x] 5 Product page: per-bottle rate, Margin/Save, no heart, stepper + View cart
- [x] 6 Account one list + business details + inline language; map-first address
- [x] 7 2 s launch animation from the native frame
- [ ] Run database/20261103_app_redesign.sql — WAITING on user
- [ ] Signed-in screen photos — BLOCKED: test browser can't sign in to this user-managed backend
- [ ] Map in APK — needs the error code shown on the phone (now displayed under the map fallback)

# Prompt-75 (Play Store finish)
- [ ] 1. Account "Phone notifications" switch: reason sheet → Android permission → register → my_push_token_save(token,'android',lang,version); OFF → my_push_token_remove; remember state; denied → settings message + Open settings.
- [ ] 2. Notification channel id `orders` "Order updates" (hi/mr names), high importance, sound, at app start; push tap opens order via order_id.
- [ ] 3. Permission reason sheets (camera/location/notifications) with Continue/Not now, en/hi/mr.
- [ ] 4. Payment screenshot via system photo picker (Camera plugin, source Photos).
- [ ] 5. Order amounts: line = qty×rate; Subtotal → −Discount+reason → bold Total; never pre-discounted lines.
- [ ] 6. Prompt-74 leftover checks: product/cart/S1,S3,S10 at 360/390/412 + tablet; hi/mr screens.
- [ ] 7. Reviewer login 9999900000/1234 fresh install, sample orders visible.
- [ ] 8. Full app pass + 1080×2400 Play screenshots in docs/play-screenshots/.
