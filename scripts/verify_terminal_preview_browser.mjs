/** Read-only browser checks using Node 22+ and a separate Chromium debugging port. */
import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.env.TERMINAL_PREVIEW_URL ?? "http://127.0.0.1:8002";
const debug = process.env.TERMINAL_CDP_URL ?? "http://127.0.0.1:9224";
const threeProductAcceptance = process.env.EPIC25_THREE_PRODUCT_ACCEPTANCE === "1";
const funpayExitLagAcceptance = process.env.EPIC25_FUNPAY_EXITLAG_ACCEPTANCE === "1";
const funpaySpotifyAcceptance = process.env.EPIC25_FUNPAY_SPOTIFY_ACCEPTANCE === "1";
const funpayDuolingoAcceptance = process.env.EPIC25_FUNPAY_DUOLINGO_ACCEPTANCE === "1";
const priceOnlyTestBase = process.env.EPIC25_PRICE_ONLY_TEST_URL;
if (priceOnlyTestBase) {
  const url = new URL(priceOnlyTestBase);
  assert.equal(url.protocol, "http:");
  assert(["127.0.0.1", "localhost"].includes(url.hostname));
  assert(!["", "80", "8000", "8001"].includes(url.port), "Use an isolated fixture app for price-only acceptance");
}
for (const address of [base, debug]) {
  const url = new URL(address);
  assert(["127.0.0.1", "localhost"].includes(url.hostname), "Use loopback test instances only");
}
const output = await mkdtemp(join(tmpdir(), "mediaengine-ui-preview-"));
const target = await (await fetch(`${debug}/json/new?about:blank`, { method: "PUT" })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
let sequence = 0;
let checks = 0;
const pending = new Map();
const errors = [];
const requests = [];
let settingsTarget;
let settingsSession;
let originalZoom;
socket.addEventListener("message", event => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const promise = pending.get(message.id);
    if (!promise) return;
    pending.delete(message.id);
    clearTimeout(promise.timer);
    if (message.error) promise.reject(new Error(JSON.stringify(message.error)));
    else promise.resolve(message.result);
  }
  if (message.method === "Runtime.exceptionThrown") errors.push(message.params);
  if (message.method === "Log.entryAdded" && message.params.entry.source === "security") errors.push(message.params);
  if (message.method === "Network.requestWillBeSent") requests.push(message.params.request);
});
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 20000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
}
async function evaluate(expression, sessionId) {
  const response = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
  assert(!response.exceptionDetails, JSON.stringify(response.exceptionDetails));
  return response.result.value;
}
async function until(expression) {
  for (let index = 0; index < 100; index++) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Browser condition timed out: ${expression}`);
}
async function ready() {
  await until('document.querySelector("main")?.getAttribute("aria-busy") === "false"');
  await evaluate("document.fonts.ready.then(() => true)");
  await new Promise(resolve => setTimeout(resolve, 250));
}
async function navigate(query = "") {
  await send("Page.navigate", { url: `${base}/terminal/preview${query}` });
  await new Promise(resolve => setTimeout(resolve, 200));
  await ready();
}
async function click(selector) {
  const point = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); el.scrollIntoView({block:"center"}); const r = el.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", button: "left", clickCount: 1, ...point });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", button: "left", clickCount: 1, ...point });
}
async function check(name, expression) {
  const passed = await evaluate(expression);
  if (!passed) console.error("Browser state:", await evaluate('({focusedTag:document.activeElement.tagName,focusedId:document.activeElement.id,modal:document.querySelector("dialog")?.matches(":modal"),width:innerWidth,ratio:devicePixelRatio})'));
  assert(passed, name);
  checks++;
  console.log(`PASS ${name}`);
}

function axRole(node) {
  return node.role?.value ?? "";
}

function axName(node) {
  return typeof node.name?.value === "string" ? node.name.value.trim() : "";
}

function hasAxNode(nodes, roles, namePattern = null) {
  const expectedRoles = Array.isArray(roles) ? roles : [roles];
  return nodes.some(node => expectedRoles.includes(axRole(node)) && (!namePattern || namePattern.test(axName(node))));
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function checkAccessibility(name, predicate) {
  const { nodes } = await send("Accessibility.getFullAXTree");
  const exposed = nodes.filter(node => !node.ignored);
  const passed = predicate(exposed);
  if (!passed) {
    console.error("Accessibility tree:", exposed.slice(0, 80).map(node => ({ role: axRole(node), name: axName(node) })));
  }
  assert(passed, name);
  checks++;
  console.log(`PASS ${name}`);
}
async function screenshot(name, fromTop = true) {
  if (fromTop) await evaluate("window.scrollTo(0, 0)");
  await until('document.getAnimations().every(animation => animation.playState !== "running" || animation.effect?.getComputedTiming().iterations === Infinity)');
  const capture = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(join(output, `${name}.png`), Buffer.from(capture.data, "base64"));
}
async function size(width, height = 900) {
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
}

async function mobileSize(width, height, deviceScaleFactor = 3) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor,
    mobile: true,
    screenWidth: width,
    screenHeight: height,
    screenOrientation: { type: "portraitPrimary", angle: 0 },
  });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
}

async function press(key, code, windowsVirtualKeyCode, modifiers = 0) {
  const params = { key, code, windowsVirtualKeyCode, nativeVirtualKeyCode: windowsVirtualKeyCode, modifiers };
  const text = key === "Enter" ? "\r" : key.length === 1 && !modifiers ? key : undefined;
  await send("Input.dispatchKeyEvent", { type: "keyDown", ...params, text });
  await send("Input.dispatchKeyEvent", { type: "keyUp", ...params });
}

async function tabTo(selector) {
  for (let index = 0; index < 60; index++) {
    if (await evaluate(`document.activeElement.matches(${JSON.stringify(selector)})`)) return;
    await press("Tab", "Tab", 9);
  }
  throw new Error(`Keyboard cannot reach ${selector}`);
}

async function setBrowserZoom(factor) {
  if (!settingsSession) {
    ({ targetId: settingsTarget } = await send("Target.createTarget", { url: "chrome://settings/appearance" }));
    ({ sessionId: settingsSession } = await send("Target.attachToTarget", { targetId: settingsTarget, flatten: true }));
    for (let index = 0; index < 50; index++) {
      if (await evaluate('typeof chrome.settingsPrivate?.getDefaultZoom === "function"', settingsSession)) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    originalZoom = await evaluate("new Promise(resolve => chrome.settingsPrivate.getDefaultZoom(resolve))", settingsSession);
  }
  await evaluate(`new Promise(resolve => chrome.settingsPrivate.setDefaultZoom(${factor}, resolve))`, settingsSession);
  await send("Page.bringToFront");
}

async function catalogReady() {
  await until('document.querySelector(".shell")?.getAttribute("aria-busy") === "false"');
  await evaluate("document.fonts.ready.then(() => true)");
}

async function workingCatalog(query = "") {
  const targetUrl = `${base}/terminal${query}`;
  await send("Page.navigate", { url: targetUrl });
  await until(`location.href===${JSON.stringify(targetUrl)} && document.documentElement.classList.contains("terminal-ready")`);
  await catalogReady();
}

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Network.enable");
  await send("Accessibility.enable");
  await send("Network.setCacheDisabled", { cacheDisabled: true });
  await size(1440);
  await navigate();
  await check("real public catalog loaded", 'document.querySelectorAll(".product-card").length > 0');
  const catalogResponse = await fetch(`${base}/api/v1/public/products?limit=50`);
  assert.equal(catalogResponse.status, 200);
  const catalogPayload = await catalogResponse.json();
  if (threeProductAcceptance) {
    assert.equal(catalogPayload.items.length, 3, "Launch catalog contains exactly three products");
    assert.equal(catalogPayload.next_cursor, null, "Launch catalog has no hidden extra page");
    assert.deepEqual(catalogPayload.items.map(product => product.catalog_hub_code).sort(), ["duolingo", "exitlag", "spotify"]);
    assert(catalogPayload.items.every(product => product.offer_count >= 1 && product.catalog_section_code === "subscriptions"), "Each launch subscription has at least one reviewed offer");
    checks += 4;
    console.log("PASS bounded three-product API contract");
  }
  const runtimeProduct = catalogPayload.items.find(product => product.name && product.marketplaces?.length);
  assert(runtimeProduct, "Catalog must expose a named product with at least one marketplace");
  const searchTerm = runtimeProduct.name;
  const marketplace = runtimeProduct.marketplaces[0];
  const marketplaceLabel = { ggsel: "GGSEL", playerok: "Playerok", funpay: "FunPay" }[marketplace] ?? marketplace;
  const visibleProductTitle = await evaluate('document.querySelector(".product-card h3").textContent.trim()');
  const visibleProductPattern = new RegExp(escapeRegex(visibleProductTitle), "i");
  await check("local font loaded", 'document.fonts.check("16px Onest")');
  await check("first products above the fold", 'document.querySelector(".product-card").getBoundingClientRect().top < 900');
  await check("square artwork", '[...document.querySelectorAll(".card-image")].every(el=>Math.abs(el.offsetWidth-el.offsetHeight)<2)');
  await check("desktop has no horizontal overflow", 'document.documentElement.scrollWidth <= innerWidth');
  await check("images loaded", '[...document.images].every(el=>el.complete && el.naturalWidth>0)');
  await check("original artwork is contained and follows verified product or hub identity", `(() => { const expected = {'7c862a70-5619-5b6d-a2aa-798560d29f18':'minecraft-pc.jpg','9a520758-e499-5837-90bb-9e6b67d7a591':'minecraft-ios.jpg'}; const hubs={exitlag:'exitlag.jpg',duolingo:'duolingo.png',spotify:'spotify.png',minecraft:'minecraft-ios.jpg'}; const products=${JSON.stringify(catalogPayload.items)}; return [...document.querySelectorAll('.product-card')].every(card=>{const img=card.querySelector('.product-art');const id=new URL(card.href).searchParams.get('product');const product=products.find(item=>item.id===id);return new URL(img.src).origin===location.origin && img.src.endsWith(expected[id]??hubs[product?.catalog_hub_code]??'product-placeholder.svg') && Math.abs(img.naturalWidth-img.naturalHeight)<=1 && getComputedStyle(img).objectFit==='contain' && img.alt.length>0;});})()`);
  await checkAccessibility("catalog accessibility tree exposes landmarks and named search controls", nodes =>
    hasAxNode(nodes, "main") &&
    hasAxNode(nodes, "search") &&
    hasAxNode(nodes, ["searchbox", "textbox"], /^Поиск товаров$/) &&
    hasAxNode(nodes, "button", /^Найти товары$/) &&
    hasAxNode(nodes, "link", visibleProductPattern));
  await check("service captions removed", '!["Цена и условия покупки уточняются", "Данные подключённого каталога", "Оригинальные предложения.", "Без выдуманных скидок."].some(text=>document.querySelector("main").textContent.includes(text))');
  await check("offer counts are compact numbers with accessible labels", '[...document.querySelectorAll(".product-card .offer-count")].every(el=>/^\\d+$/.test(el.innerText.trim()) && el.getAttribute("aria-label").includes("предложени"))');
  await check("card logos come from real product memberships", `(async()=>{const response=await fetch('/api/v1/public/products?limit=50');const data=await response.json();const names={ggsel:'GGSEL',playerok:'Playerok',funpay:'FunPay'};return [...document.querySelectorAll('.product-card')].every(card=>{const product=data.items.find(p=>p.id===new URL(card.href).searchParams.get('product'));const actual=[...card.querySelectorAll('.marketplace-logos .market-mark')].map(el=>el.getAttribute('aria-label'));return product.marketplaces.length>0 && JSON.stringify(actual)===JSON.stringify(product.marketplaces.map(code=>names[code]??code)) && card.querySelector('.offer-count').innerText.trim()===String(product.offer_count);});})()`);
  await screenshot("01-catalog-desktop");
  await evaluate('document.querySelector(".product-card .market-logo").dispatchEvent(new Event("error"))');
  await check("failed logo preserves marketplace name", '(() => { const el = document.querySelector(".product-card .image-unavailable"); return !!el && el.querySelector("img").hidden && el.innerText.trim() === el.getAttribute("aria-label"); })()');
  await click(".product-card");
  await ready();
  const visibleDetailTitle = await evaluate('document.querySelector("#productTitle").textContent.trim()');
  const visibleDetailPattern = new RegExp(escapeRegex(visibleDetailTitle), "i");
  await check("product opens in a distinct page", '!!document.querySelector("#productTitle") && !document.querySelector(".hero")');
  await check("marketplace offers visible", 'document.querySelectorAll(".offer-row").length > 0');
  await check("source links safe", '[...document.querySelectorAll(".offer-row a")].every(a=>a.protocol==="https:" && a.rel.includes("noopener"))');
  await checkAccessibility("product accessibility tree exposes its heading and source actions", nodes =>
    hasAxNode(nodes, "heading", visibleDetailPattern) &&
    hasAxNode(nodes, "link", /^На площадку/));
  await check("mixed currencies not presented as a lowest price", '!document.querySelector(".notice")?.textContent.includes("Цены в разных валютах") || !document.querySelector(".notice")?.textContent.includes("Лучшее предложение:")');
  await screenshot("02-product-desktop");
  await evaluate('document.querySelector(".product-cover").src="/terminal/preview/missing-artwork.jpg"');
  await until('document.querySelector(".product-cover").src.endsWith("product-placeholder.svg") && document.querySelector(".product-cover").complete');
  await check("failed artwork uses neutral local fallback", 'document.querySelector(".product-cover").naturalWidth>0 && document.querySelector(".product-cover").alt==="Изображение товара недоступно"');
  await evaluate('document.querySelector(".product-cover").dispatchEvent(new Event("error"))');
  await check("fallback failure keeps layout without a retry loop", 'document.querySelector(".product-cover").classList.contains("art-unavailable") && document.querySelector(".product-cover").src.endsWith("product-placeholder.svg") && document.querySelector(".product-cover").offsetWidth===220');
  await evaluate("history.back()");
  await ready();
  await check("browser back restores catalog", '!!document.querySelector("#catalog")');
  await navigate(`?q=${encodeURIComponent(searchTerm)}&marketplace=${encodeURIComponent(marketplace)}`);
  await click(".product-card");
  await ready();
  await click(".back");
  await ready();
  await check("back link preserves search and marketplace", `new URLSearchParams(location.search).get("q")===${JSON.stringify(searchTerm)} && document.querySelector("[aria-current=page]").textContent.includes(${JSON.stringify(marketplaceLabel)})`);
  await navigate("?q=there-is-no-such-product-92");
  await check("real empty search", '!!document.querySelector(".empty") && !document.querySelector(".product-card")');
  await navigate("?screen=review");
  await check("review identifies exact target", 'document.querySelector(".target code").textContent.length===36');
  await check("link requires facts", 'document.querySelector("#facts").required');
  await click('input[value="create"]');
  await check("new product facts optional", '!document.querySelector("#facts").required');
  await click('input[value="link"]');
  await evaluate('document.querySelector("#facts").value="   "; document.querySelector("#decisionForm").requestSubmit()');
  await check("whitespace cannot confirm link", '!document.querySelector("#factsError").hidden && !document.querySelector("dialog").open');
  await evaluate('document.querySelector("#facts").value="PC, Java & Bedrock, цифровой ключ"');
  await screenshot("03-review-desktop");
  await click('#decisionForm button[type="submit"]');
  await check("confirmation repeats exact target ID", 'document.querySelector("dialog").open && document.querySelector("#dialogBody").textContent.includes(document.querySelector(".target code").textContent)');
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await until('!document.querySelector("dialog").open');
  await check("dismiss preserves facts", '!document.querySelector("dialog").open && document.querySelector("#facts").value.includes("Bedrock")');
  await click("#profileButton");
  await check("four explicit preview roles", 'document.querySelectorAll("#previewRole option").length===4');
  await evaluate('document.querySelector("#previewRole").value="admin";document.querySelector("#previewRole").dispatchEvent(new Event("change",{bubbles:true}))');
  await check("role switch has preview disclaimer", 'document.querySelector("#dialogBody").textContent.includes("не меняет реальные права") && document.querySelector("#roleLabel").textContent==="Админ"');
  await click("#closeDialog");
  await mobileSize(390, 844);
  await navigate();
  await check("mobile device emulation exposes touch and coarse pointer", 'navigator.maxTouchPoints===5 && matchMedia("(pointer: coarse)").matches');
  await check("mobile catalog fits", 'document.documentElement.scrollWidth<=innerWidth');
  await checkAccessibility("mobile accessibility tree retains catalog landmarks", nodes =>
    hasAxNode(nodes, "main") &&
    hasAxNode(nodes, "search") &&
    hasAxNode(nodes, ["searchbox", "textbox"], /^Поиск товаров$/) &&
    hasAxNode(nodes, "link", visibleProductPattern));
  await check("mobile marketplace strip stays inside each card", '[...document.querySelectorAll(".product-card")].every(card=>card.querySelector(".offer-footprint").getBoundingClientRect().right<=card.getBoundingClientRect().right+1)');
  await check("platform badges leave the artwork title visible", '[...document.querySelectorAll(".card-image .art-label")].every(el=>el.getBoundingClientRect().top>el.parentElement.getBoundingClientRect().top+el.parentElement.offsetHeight/2 && el.offsetHeight<32)');
  await screenshot("04-catalog-mobile");
  await evaluate('document.querySelector("#catalog").scrollIntoView({block:"start"})');
  await screenshot("04b-catalog-mobile-offers", false);
  await mobileSize(320, 740);
  await check("small mobile offer rows fit", 'document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll(".product-card .offer-count")].every(el=>el.getBoundingClientRect().right<=el.closest(".product-card").getBoundingClientRect().right+1)');
  await mobileSize(390, 844);
  await click(".product-card");
  await ready();
  await check("mobile product fits", 'document.documentElement.scrollWidth<=innerWidth');
  await check("mobile product cover stays square", 'Math.abs(document.querySelector(".product-cover").offsetWidth-document.querySelector(".product-cover").offsetHeight)<2');
  await screenshot("05-product-mobile");
  await navigate("?screen=review");
  await check("mobile review fits", 'document.documentElement.scrollWidth<=innerWidth');
  await check("mobile queue is a compact native selector", 'document.querySelector("#reviewSelect").offsetWidth>0 && getComputedStyle(document.querySelector(".queue button")).display==="none"');
  await checkAccessibility("review accessibility tree exposes the decision form", nodes =>
    hasAxNode(nodes, "heading", /^Проверка объявления$/) &&
    hasAxNode(nodes, "radio", /Связать с этим товаром/) &&
    hasAxNode(nodes, "textbox", /На чём основано решение/));
  await screenshot("06-review-mobile");
  await mobileSize(320, 740);
  await check("small mobile review fits", 'document.documentElement.scrollWidth<=innerWidth');
  await size(720, 450);
  await navigate();
  await check("200-percent equivalent layout fits", 'document.documentElement.scrollWidth<=innerWidth');
  await size(1440);
  const missing = await fetch(`${base}/terminal/preview/not-found`);
  assert.equal(missing.status, 404);
  checks++;
  console.log("PASS actual HTML 404 HTTP status");
  await navigate("/not-found");
  await check("404 has recovery action", 'document.querySelector(".error-number").textContent==="404" && !!document.querySelector(".error-state a")');
  await checkAccessibility("404 accessibility tree exposes recovery content", nodes =>
    hasAxNode(nodes, "main") &&
    hasAxNode(nodes, "heading", /здесь ничего нет/i) &&
    hasAxNode(nodes, "link", /В каталог/));
  await screenshot("07-not-found-desktop");
  await navigate("?screen=error");
  await check("error demo does not claim logging", 'document.querySelector("main").textContent.includes("Отчёт об ошибке не отправлен")');
  await screenshot("08-error-desktop");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await navigate();
  await click("#profileButton");
  await check("reduced motion disables animations", 'document.getAnimations().length===0');
  await click("#closeDialog");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `
    window.__package6LongTasks = [];
    window.__package6LongTaskSupported = PerformanceObserver.supportedEntryTypes?.includes("longtask") ?? false;
    if (window.__package6LongTaskSupported) {
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.__package6LongTasks.push(entry.duration);
      }).observe({ entryTypes: ["longtask"] });
    }
  ` });
  await send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await navigate("?screen=density");
  await check("50-card density only in labelled test mode", 'document.querySelectorAll(".product-card").length===50 && document.querySelector(".notice").textContent.includes("только в браузере")');
  await check("dense page fits", 'document.documentElement.scrollWidth<=innerWidth');
  await evaluate('window.scrollTo(0, document.body.scrollHeight);window.scrollTo(0, 0);new Promise(resolve=>setTimeout(resolve,500))');
  const densityPerformance = await evaluate(`(() => {
    const tasks = window.__package6LongTasks || [];
    const activeFiniteAnimations = document.getAnimations().filter(animation =>
      animation.playState === "running" && animation.effect?.getComputedTiming().iterations !== Infinity
    ).length;
    const activeTransitionAll = [...document.querySelectorAll("*")].filter(element => {
      const style = getComputedStyle(element);
      return style.transitionProperty.split(",").some(property => property.trim() === "all") &&
        style.transitionDuration.split(",").some(duration => parseFloat(duration) > 0);
    }).length;
    return {
      supported: window.__package6LongTaskSupported,
      count: tasks.length,
      maximum: tasks.length ? Math.max(...tasks) : 0,
      total: tasks.reduce((sum, duration) => sum + duration, 0),
      activeFiniteAnimations,
      activeTransitionAll,
    };
  })()`);
  assert(densityPerformance.supported, "Long Task API must be available in acceptance browser");
  assert(densityPerformance.maximum <= 250, JSON.stringify(densityPerformance));
  assert(densityPerformance.total <= 750, JSON.stringify(densityPerformance));
  assert.equal(densityPerformance.activeFiniteAnimations, 0, JSON.stringify(densityPerformance));
  assert.equal(densityPerformance.activeTransitionAll, 0, JSON.stringify(densityPerformance));
  checks += 5;
  console.log(`PASS dense motion budget ${JSON.stringify(densityPerformance)}`);
  await evaluate(`document.querySelectorAll('.market-nav a')[1].click();document.querySelector('#searchInput').value=${JSON.stringify(searchTerm)};document.querySelector('#searchForm').requestSubmit()`);
  await ready();
  await check("rapid navigation retains latest intent", `document.querySelector("#catalogTitle").textContent.includes(${JSON.stringify(searchTerm)}) && !location.search.includes("marketplace")`);
  await send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await evaluate('document.querySelector("#searchForm").requestSubmit()');
  await ready();
  await check("actual network failure has retry", '!!document.querySelector("[data-action=retry]") && document.querySelector("main").textContent.includes("Не удалось подключиться")');
  await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await click('[data-action="retry"]');
  await ready();
  await check("retry recovers catalog", 'document.querySelectorAll(".product-card").length>0');
  await check("product imagery never hotlinks external hosts", '[...document.querySelectorAll(".product-art")].every(img=>new URL(img.currentSrc||img.src).origin===location.origin)');

  await navigate();
  await press("Tab", "Tab", 9);
  await check("keyboard starts at visible skip link", 'document.activeElement.matches(".skip") && document.activeElement.getBoundingClientRect().top>=0');
  await press("Enter", "Enter", 13);
  await check("skip link moves focus to content", 'document.activeElement.id==="main"');
  await tabTo("#searchInput");
  await send("Input.insertText", { text: searchTerm });
  await press("Enter", "Enter", 13);
  await ready();
  await check("keyboard search announces new content through focus", `document.activeElement.id==="main" && document.querySelector("#catalogTitle").textContent.includes(${JSON.stringify(searchTerm)})`);
  await check("keyboard search does not frame the entire results region", 'getComputedStyle(document.activeElement).outlineStyle==="none"');
  await tabTo(".product-card");
  await check("keyboard product link has visible focus", 'document.activeElement.matches(":focus-visible") && parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=2');
  await screenshot("09-keyboard-card-focus", false);
  await press("Enter", "Enter", 13);
  await ready();
  await check("keyboard opens product with content focus", 'document.activeElement.id==="main" && !!document.querySelector("#productTitle")');
  await tabTo(".back");
  await press("Enter", "Enter", 13);
  await ready();
  await check("keyboard return preserves search", `document.querySelector("#catalogTitle").textContent.includes(${JSON.stringify(searchTerm)})`);
  await tabTo("#profileButton");
  await press("Enter", "Enter", 13);
  await check("dialog has an accessible name and initial focus", 'document.querySelector("dialog").open && document.activeElement.id==="closeDialog" && document.getElementById(document.querySelector("dialog").getAttribute("aria-labelledby")).textContent.length>0');
  await press("Tab", "Tab", 9, 8);
  await check("dialog reverse tab stays inside", 'document.activeElement.closest("dialog")!==null');
  await press("Tab", "Tab", 9);
  await check("dialog forward tab stays inside", 'document.activeElement.closest("dialog")!==null');
  await press("Escape", "Escape", 27);
  await check("escape restores focus to dialog opener", '!document.querySelector("dialog").open && document.activeElement.id==="profileButton"');
  await press("Enter", "Enter", 13);
  await tabTo('.screen-links a[href$="screen=review"]');
  await press("Enter", "Enter", 13);
  await ready();
  await tabTo("#facts");
  await send("Input.insertText", { text: "   " });
  await tabTo('#decisionForm button[type="submit"]');
  await press("Enter", "Enter", 13);
  await check("invalid keyboard submission focuses explained error", 'document.activeElement.id==="facts" && document.activeElement.getAttribute("aria-invalid")==="true" && document.activeElement.getAttribute("aria-describedby").includes("factsError") && !document.querySelector("#factsError").hidden');
  await send("Input.insertText", { text: "PC, Java & Bedrock" });
  await press("/", "Slash", 191);
  await check("search shortcut does not steal textarea focus", 'document.activeElement.id==="facts"');
  await tabTo('#decisionForm button[type="submit"]');
  await press("Enter", "Enter", 13);
  await check("keyboard confirmation identifies target", 'document.querySelector("dialog").open && document.querySelector("#dialogBody").textContent.includes(document.querySelector(".target code").textContent)');
  await press("Escape", "Escape", 27);
  await check("dismiss returns to decision without losing facts", 'document.activeElement.matches("#decisionForm button[type=submit]") && document.querySelector("#facts").value.includes("Bedrock")');

  // Set native zoom only in the dedicated test profile, not CSS zoom or pinch scale.
  await send("Emulation.clearDeviceMetricsOverride");
  const { windowId } = await send("Browser.getWindowForTarget");
  await send("Browser.setWindowBounds", { windowId, bounds: { width: 1440, height: 1000 } });
  await setBrowserZoom(1);
  await navigate();
  const baseline = await evaluate('({width:innerWidth,ratio:devicePixelRatio})');
  await setBrowserZoom(2);
  await navigate();
  await check("native browser zoom is actually 200 percent", `Math.abs(devicePixelRatio/${baseline.ratio}-2)<0.05 && Math.abs(innerWidth/${baseline.width}-.5)<0.02`);
  await check("200-percent catalog reflows without overflow", 'document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll(".product-card").length>0');
  await check("200-percent compact cards keep logos and count together", '[...document.querySelectorAll(".compact .offer-footprint")].every(row=>Math.abs(row.querySelector(".marketplace-logos").getBoundingClientRect().top-row.querySelector(".offer-count").getBoundingClientRect().top)<8)');
  await screenshot("10-native-zoom-catalog");
  await evaluate('document.querySelector("#catalogTitle").scrollIntoView({block:"start"})');
  await screenshot("10b-native-zoom-cards", false);
  await tabTo(".product-card");
  await press("Enter", "Enter", 13);
  await ready();
  await check("200-percent product preserves prices and source actions", 'document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll(".offer-row")].every(row=>row.querySelector(".offer-price").getBoundingClientRect().width>0 && row.querySelector("a").getBoundingClientRect().right<=innerWidth)');
  await screenshot("11-native-zoom-product");
  await evaluate('document.querySelector(".offer-row").scrollIntoView({block:"start"})');
  await screenshot("11b-native-zoom-prices", false);
  await navigate("?screen=review");
  await check("200-percent review preserves form and action", 'document.documentElement.scrollWidth<=innerWidth && document.querySelector("#facts").getBoundingClientRect().right<=innerWidth && document.querySelector("#decisionForm button[type=submit]").getBoundingClientRect().right<=innerWidth');
  await screenshot("12-native-zoom-review");
  await evaluate('document.querySelector("#facts").scrollIntoView({block:"center"})');
  await screenshot("12b-native-zoom-form", false);
  await tabTo("#profileButton");
  await press("Enter", "Enter", 13);
  await check("200-percent dialog fits viewport and scrolls vertically", '(() => {const el=document.querySelector("dialog");const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight+1 && el.scrollWidth<=el.clientWidth;})()');
  await screenshot("13-native-zoom-dialog");
  await press("Escape", "Escape", 27);
  await setBrowserZoom(originalZoom);
  await size(1440);
  await workingCatalog();
  await check("working catalog uses real products without preview tools", 'document.querySelectorAll(".product-card").length>0 && !document.querySelector("#previewTools") && !document.querySelector("#profileButton") && document.querySelector("#details").hidden');
  await check("working catalog has local official artwork", '[...document.querySelectorAll(".product-art")].every(img=>img.complete && img.naturalWidth>0 && img.src.startsWith(location.origin))');
  await check("working catalog starts above fold", 'document.querySelector(".product-card").getBoundingClientRect().top<innerHeight-120');
  await screenshot("14-working-catalog");
  if (threeProductAcceptance) {
    await check("three launch cards use service artwork rather than placeholders", 'document.querySelectorAll(".product-card").length===3 && [...document.querySelectorAll(".product-card .product-art")].every(img=>img.complete && img.naturalWidth>0 && !img.src.includes("placeholder"))');
    await check("all three service hubs are visible", 'document.querySelectorAll("#catalogHubList .catalog-hub").length===3');
    await check("unclassified names do not acquire guessed branded artwork", '(async()=>{const {infoFor,catalogHubInfo}=await import("/terminal/preview/presentation.js");return infoFor({id:"unclassified-check",name:"Spotify Premium"}).image==="product-placeholder.svg" && catalogHubInfo("constructor")===null;})()');
    for (const product of catalogPayload.items) {
      await workingCatalog();
      const hubTitle = { exitlag: "ExitLag", duolingo: "Duolingo", spotify: "Spotify" }[product.catalog_hub_code];
      const hubIndex = await evaluate(`[...document.querySelectorAll("#catalogHubList .catalog-hub")].findIndex(button=>button.querySelector("strong").textContent===${JSON.stringify(hubTitle)})`);
      assert(hubIndex >= 0);
      await click(`#catalogHubList [data-hub-index="${hubIndex}"]`);
      await until(`new URLSearchParams(location.search).get("hub")===${JSON.stringify(product.catalog_hub_code)} && document.querySelectorAll(".product-card").length===1 && document.querySelector(".shell").getAttribute("aria-busy")==="false"`);
      await check(`${hubTitle} hub shows only its reviewed product`, `document.querySelector(".product-card").dataset.productId===${JSON.stringify(product.id)} && !document.querySelector("#catalogSectionPanel").hidden`);
      await click('#catalogSectionList [data-section-index="0"]');
      await until('new URLSearchParams(location.search).get("section")==="subscriptions" && document.querySelector(".shell").getAttribute("aria-busy")==="false"');
      await check(`${hubTitle} subscription section preserves the one-card bound`, `document.querySelectorAll(".product-card").length===1 && document.querySelector(".product-card").dataset.productId===${JSON.stringify(product.id)}`);
      await click(".product-card");
      await until('document.querySelector("#details").getAttribute("aria-busy")==="false"');
      await check(`${hubTitle} detail preserves the reviewed name and sources`, `document.querySelector("#originalName").textContent===${JSON.stringify(product.name)} && document.querySelectorAll(".offer-row").length===${product.offer_count} && [...document.querySelectorAll(".offer-row a")].some(a=>a.href===${JSON.stringify(product.best_offer.url)})`);
      await screenshot(`epic25-${product.catalog_hub_code}`);
    }
    await workingCatalog();
  }
  await click("#filtersButton");
  await check("working filters expose previous sort and price controls", '!document.querySelector("#catalogFilters").hidden && document.querySelectorAll("#sortFilter option").length===4');
  await evaluate('document.querySelector("#minPriceInput").value="100";document.querySelector("#maxPriceInput").value="10"');
  await click('#catalogFilters button[type="submit"]');
  await check("working price range rejects inverted bounds", '!document.querySelector("#maxPriceInput").checkValidity() && document.activeElement.id==="maxPriceInput"');
  await evaluate(`document.querySelector("#minPriceInput").value="";document.querySelector("#maxPriceInput").value="";document.querySelector("#maxPriceInput").dispatchEvent(new Event("input"));document.querySelector("#searchInput").value=${JSON.stringify(searchTerm)};document.querySelector("#sortFilter").value="name:asc";document.querySelector("#searchForm").requestSubmit()`);
  await catalogReady();
  await check("working search and sort survive in URL", `new URLSearchParams(location.search).get("q")===${JSON.stringify(searchTerm)} && new URLSearchParams(location.search).get("sort")==="name" && document.querySelectorAll(".product-card").length>0`);
  await click(`[data-marketplace="${marketplace}"]`);
  await catalogReady();
  await check("working marketplace filter preserves query and sort", `new URLSearchParams(location.search).get("marketplace")===${JSON.stringify(marketplace)} && document.querySelector("#sortFilter").value==="name:asc" && document.querySelector("#searchInput").value===${JSON.stringify(searchTerm)}`);
  await screenshot("15-working-filters");
  const catalogQuery = await evaluate("location.search");
  const selectedProductId = await evaluate('document.querySelector(".product-card").dataset.productId');
  const comparisonResponse = await fetch(`${base}/api/v1/public/products/${selectedProductId}/comparison`);
  assert.equal(comparisonResponse.status, 200);
  const comparisonPayload = await comparisonResponse.json();
  const expectedComparisonText = comparisonPayload.status === "currency_mismatch"
    ? "Цены в разных валютах"
    : comparisonPayload.best_offer && comparisonPayload.offers.some(offer => offer.source_failed_at)
      ? "Минимум по сохранённым ценам"
    : comparisonPayload.status === "price_only"
      ? "Минимальная цена в подборке"
      : comparisonPayload.best_offer
        ? "Лучшее предложение"
        : "Сопоставимых цен пока нет";
  await click(".product-card");
  await until('document.querySelector("#details").getAttribute("aria-busy")==="false"');
  await check("working product is a distinct view with source rows", 'document.querySelector("#catalogView").hidden && !document.querySelector("#details").hidden && document.querySelectorAll(".offer-row").length>0');
  await check("working detail shows original name and truthful currency status", `document.querySelector("#originalName").textContent.length>0 && document.querySelector("#comparisonCard").textContent.includes(${JSON.stringify(expectedComparisonText)})`);
  await check("working history section remains available", 'document.querySelector("#historyCard").textContent.trim().length>0');
  await check("working source links are safe", '[...document.querySelectorAll(".offer-row a")].every(a=>a.protocol==="https:" && a.rel.includes("noopener") && a.rel.includes("noreferrer"))');
  await screenshot("16-working-product");
  await click("#backToCatalog");
  await until(`location.search===${JSON.stringify(catalogQuery)} && !document.querySelector("#catalogView").hidden`);
  await catalogReady();
  await check("working back restores filters and page title", `document.querySelector("#marketplaceFilter").value===${JSON.stringify(marketplace)} && document.querySelector("#sortFilter").value==="name:asc" && document.title.startsWith("Каталог")`);
  if (await evaluate('!!document.querySelector(\'.category-filter[data-category-index="0"]\')')) {
    await click('.category-filter[data-category-index="0"]');
    await catalogReady();
    await check("working category uses existing API state", 'new URLSearchParams(location.search).has("category")');
  } else {
    await check("missing real categories have an explicit empty state", 'document.querySelector("#categoryList").textContent.includes("пока недоступны")');
  }
  await workingCatalog("?q=not-a-real-product-xyz");
  await check("working empty search never shows stale product", '!document.querySelector(".product-card") && document.querySelector("#details").hidden');
  await workingCatalog("?category=not-a-real-category-xyz");
  await check("category deep link sends filter and returns honest empty result", '!document.querySelector(".product-card") && performance.getEntriesByType("resource").some(entry=>entry.name.includes("/api/v1/public/products?") && new URL(entry.name).searchParams.get("category")==="not-a-real-category-xyz")');
  await workingCatalog(`?product=${encodeURIComponent(runtimeProduct.id)}`);
  await check("working product deep link loads", `!document.querySelector("#details").hidden && document.querySelector("#originalName").textContent===${JSON.stringify(runtimeProduct.name)}`);
  await evaluate('history.replaceState(null, "", location.href)');
  await click("#backToCatalog");
  await until('!new URLSearchParams(location.search).has("product") && !document.querySelector("#catalogView").hidden');
  await catalogReady();
  await check("direct product can return without browser history", '!document.querySelector("#catalogView").hidden && !new URLSearchParams(location.search).has("product")');
  await size(390, 844);
  await workingCatalog();
  await check("working mobile catalog fits", 'document.documentElement.scrollWidth<=innerWidth');
  await screenshot("17-working-mobile");
  await click("#filtersButton");
  await check("working mobile filters fit", 'document.documentElement.scrollWidth<=innerWidth && document.querySelector("#maxPriceInput").getBoundingClientRect().right<=innerWidth');
  await click(".product-card");
  await until('document.querySelector("#details").getAttribute("aria-busy")==="false"');
  await check("working mobile product fits", 'document.documentElement.scrollWidth<=innerWidth');
  await screenshot("18-working-mobile-product");
  await size(320, 844);
  await check("working narrow product fits", 'document.documentElement.scrollWidth<=innerWidth');
  await size(1440);
  await workingCatalog();
  await send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await click("#refreshButton");
  await catalogReady();
  await check("working offline state retains explained retry", 'document.querySelector("#apiStatus").classList.contains("error") && !document.querySelector("#refreshButton").disabled && document.querySelector("#productGrid").textContent.includes("Проверьте соединение")');
  await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await click("#refreshButton");
  await catalogReady();
  await check("working retry restores real catalog", 'document.querySelectorAll(".product-card").length>0');
  await check("working cabinet link retains authenticated workspace", 'document.querySelector(".header .profile").getAttribute("href")==="/terminal/review"');
  await workingCatalog();
  await press("Tab", "Tab", 9);
  await press("Enter", "Enter", 13);
  await check("working keyboard skip reaches content", 'document.activeElement.id==="main"');
  await tabTo(".product-card");
  await check("working keyboard card focus is visible", 'document.activeElement.matches(":focus-visible") && parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=2');
  await press("Enter", "Enter", 13);
  await until('document.querySelector("#details").getAttribute("aria-busy")==="false"');
  await check("working keyboard product focuses new view", 'document.activeElement.id==="main" && !document.querySelector("#details").hidden');
  await send("Emulation.clearDeviceMetricsOverride");
  await setBrowserZoom(2);
  await workingCatalog();
  await check("working catalog supports native 200-percent zoom", 'devicePixelRatio>=2 && document.documentElement.scrollWidth<=innerWidth');
  await screenshot("19-working-zoom");
  await click(".product-card");
  await until('document.querySelector("#details").getAttribute("aria-busy")==="false"');
  await check("working zoom preserves prices and actions", 'document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll(".offer-row a")].every(a=>a.getBoundingClientRect().right<=innerWidth)');
  await evaluate('document.querySelector(".offer-row").scrollIntoView({block:"start"})');
  await screenshot("20-working-zoom-prices", false);
  await setBrowserZoom(originalZoom);
  if (funpayExitLagAcceptance || funpaySpotifyAcceptance || funpayDuolingoAcceptance) {
    assert(threeProductAcceptance, "Second-source acceptance requires the bounded launch catalog");
    const approvedPairs = [
      { enabled: funpayExitLagAcceptance, hub: "exitlag", title: "ExitLag", id: "dc7a6323-d5fc-5675-a2ff-0fe6ab4a70d1", funpayId: "19847269", ggselId: "5077855", desktop: "21-approved-funpay-desktop", mobile: "22-approved-funpay-mobile" },
      { enabled: funpaySpotifyAcceptance, hub: "spotify", title: "Spotify", id: "b7936dd8-1bd9-5073-ab02-59b381dfec9a", funpayId: "79355854", ggselId: "102361507", desktop: "23-approved-spotify-desktop", mobile: "24-approved-spotify-mobile" },
      { enabled: funpayDuolingoAcceptance, hub: "duolingo", title: "Duolingo", id: "9c0f59b4-7479-5034-9c21-f7a4e6d86967", funpayId: "82381719", ggselId: "103585387", desktop: "25-approved-duolingo-desktop", mobile: "26-approved-duolingo-mobile" },
    ].filter(pair => pair.enabled);
    assert(catalogPayload.items.every(product => {
      const paired = approvedPairs.some(pair => pair.hub === product.catalog_hub_code);
      return product.offer_count === (paired ? 2 : 1) &&
        JSON.stringify(product.marketplaces) === JSON.stringify(paired ? ["funpay", "ggsel"] : ["ggsel"]);
    }), "Only the explicitly approved second-source pairs may appear");
    for (const pair of approvedPairs) {
      const product = catalogPayload.items.find(item => item.catalog_hub_code === pair.hub);
      assert.equal(product.id, pair.id);
      assert.equal(product.offer_count, 2);
      assert.deepEqual(product.marketplaces, ["funpay", "ggsel"]);
      checks++;
      console.log(`PASS approved ${pair.title} FunPay source adds an offer, not a fourth product`);
      const response = await fetch(`${base}/api/v1/public/products/${product.id}/comparison`);
      assert.equal(response.status, 200);
      const comparison = await response.json();
      assert.equal(comparison.status, "price_only");
      assert.deepEqual(comparison.offers.map(offer=>`${offer.marketplace}/${offer.external_id}`).sort(), [`funpay/${pair.funpayId}`, `ggsel/${pair.ggselId}`]);
      assert(comparison.offers.every(offer=>offer.currency==="RUB" && Number(offer.price)>0));
      const cheapest = [...comparison.offers].sort((a,b)=>Number(a.price)-Number(b.price))[0];
      assert.equal(comparison.best_offer.external_id, cheapest.external_id);
      assert.equal(comparison.differences.length, 1);
      const spread = Number(comparison.differences[0].offer.price)-Number(comparison.best_offer.price);
      assert(Math.abs(Number(comparison.differences[0].absolute_difference)-spread)<0.000001);
      checks++;
      console.log(`PASS real ${pair.title} pair has a minimum and price spread, not invented profit`);
      await size(1440);
      await workingCatalog(`?q=${encodeURIComponent(pair.title)}`);
      await check(`approved ${pair.title} card displays both marketplace logos and count two`, 'document.querySelectorAll(".product-card").length===1 && document.querySelectorAll(".product-card .market-mark").length===2 && document.querySelector(".product-card .offer-count").textContent.trim()==="2"');
      await click(".product-card");
      await until('document.querySelector("#details")?.getAttribute("aria-busy")==="false"');
      const sourceUrls = comparison.offers.map(offer => offer.url);
      await check(`${pair.title} comparison shows both approved source links`, `document.querySelectorAll(".offer-row").length===2 && ${JSON.stringify(sourceUrls)}.every(url=>[...document.querySelectorAll(".offer-row a")].some(a=>a.href===url))`);
      const sourceTitles = comparison.offers.map(offer => offer.title);
      await check(`${pair.title} keeps each original source title visible`, `${JSON.stringify(sourceTitles)}.every(title=>[...document.querySelectorAll(".offer-row")].some(row=>row.textContent.includes(title)))`);
      await check(`${pair.title} offers show their own observation and failure evidence`, `(() => {
        const expected = ${JSON.stringify(comparison.offers)};
        return expected.every(offer => {
          const row = [...document.querySelectorAll('.offer-row')].find(row => row.querySelector('a')?.href === offer.url);
          const evidence = row?.querySelector('.offer-freshness');
          const state = offer.source_failed_at ? 'failed' : offer.price_observed_at ? 'observed' : 'unknown';
          return evidence?.dataset.refreshState === state &&
            (!offer.price_observed_at || [...evidence.querySelectorAll('time')].some(time => Date.parse(time.dateTime) === Date.parse(offer.price_observed_at))) &&
            (!offer.source_failed_at || evidence.textContent.includes('Показана сохранённая цена'));
        });
      })()`);
      await check(`${pair.title} comparison warns only about actual source failures`, `Boolean(document.querySelector('#comparisonCard .comparison-refresh-warning')) === ${comparison.offers.some(offer=>offer.source_failed_at != null)}`);
      const heading = comparison.offers.some(offer => offer.source_failed_at)
        ? "Минимум по сохранённым ценам" : "Минимальная цена в подборке";
      await check(`${pair.title} comparison is price-only without blocking unknown terms`, `document.querySelector("#comparisonCard h3")?.textContent===${JSON.stringify(heading)} && document.querySelector("#comparisonCard").textContent.includes("не прибыль")`);
      const displayedSpread = Number(comparison.differences[0].absolute_difference).toLocaleString("ru-RU", {minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\s/g, "");
      await check(`${pair.title} comparison renders the stored API spread`, `document.querySelector('#comparisonCard').textContent.replace(/\\s/g,'').includes(${JSON.stringify(displayedSpread)})`);
      await evaluate('document.querySelector("#comparisonCard").scrollIntoView({block:"center",behavior:"instant"})');
      await screenshot(pair.desktop, false);
      await mobileSize(390, 844);
      await check(`approved ${pair.title} two-source comparison fits mobile`, 'document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll(".offer-row a")].every(a=>a.getBoundingClientRect().right<=innerWidth)');
      await check(`${pair.title} mobile freshness text stays inside source rows`, '[...document.querySelectorAll(".offer-freshness")].every(evidence=>evidence.getBoundingClientRect().right<=innerWidth && evidence.getBoundingClientRect().left>=0)');
      await screenshot(pair.mobile, false);
    }
  }
  if (priceOnlyTestBase) {
    const fixtureId = "00000000-0000-0000-0000-0000000061ab";
    const response = await fetch(`${priceOnlyTestBase}/api/v1/public/products/${fixtureId}/comparison`);
    assert.equal(response.status, 200);
    const comparison = await response.json();
    assert(comparison.product.name.startsWith("Offline fixture subscription"), "Never introduce synthetic offers into the working catalog");
    assert.equal(comparison.status, "price_only");
    assert.equal(comparison.best_offer.external_id, "activation-fixture-2");
    assert.equal(Number(comparison.best_offer.price), 501);
    assert.equal(Number(comparison.differences[0].absolute_difference), 199);
    checks++;
    console.log("PASS real fixture API exposes price-only status, minimum and Decimal spread");
    await size(1440);
    await send("Page.navigate", { url: `${priceOnlyTestBase}/terminal?product=${fixtureId}` });
    await until(`location.origin===${JSON.stringify(priceOnlyTestBase)} && document.querySelector('#originalName')?.textContent.startsWith('Offline fixture subscription') && document.querySelector('#details')?.hidden===false && document.querySelector('#details').getAttribute('aria-busy')==='false'`);
    await check("working price-only result shows a minimum rather than blocked comparison", 'document.querySelector("#comparisonCard h3")?.textContent==="Минимальная цена в подборке"');
    await check("working price-only notice discloses unverified terms and no profit claim", 'document.querySelector("#comparisonCard").textContent.includes("Условия активации проверены не полностью") && document.querySelector("#comparisonCard").textContent.includes("не прибыль")');
    await evaluate('document.querySelector("#comparisonCard").scrollIntoView({block:"center",behavior:"instant"})');
    await screenshot("21-price-only-desktop", false);
    await mobileSize(390, 844);
    await check("working mobile price-only result keeps both real fixture source rows", 'document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll(".offer-row").length===2');
    await screenshot("22-price-only-mobile", false);
    await size(1440);
    await send("Page.navigate", { url: `${priceOnlyTestBase}/terminal/preview?screen=product&product=${fixtureId}` });
    await until(`location.pathname==='/terminal/preview' && document.querySelector('#productTitle')?.textContent.startsWith('Offline fixture subscription') && document.querySelector('main')?.getAttribute('aria-busy')==='false'`);
    await check("preview price-only result agrees with the working interface", 'document.querySelector("#offers .notice")?.textContent.includes("Минимальная цена в подборке") && document.querySelector("#offers .notice").textContent.includes("не прибыль")');
    assert(requests.filter(request=>request.url.startsWith(priceOnlyTestBase)).every(request=>request.method==="GET"), "Fixture acceptance is read-only");
    checks++;
    console.log("PASS fixture acceptance uses read-only application requests");
  }
  assert.deepEqual(errors, [], "No runtime or CSP errors");
  checks++;
  assert(requests.filter(request=>request.url.startsWith(base)).every(request=>request.method==="GET"), "Preview must not mutate backend");
  checks++;
  console.log(`PASS ${checks} browser checks; no runtime/CSP errors; all application requests GET`);
  console.log(`Screenshots: ${output}`);
} finally {
  if (settingsSession && originalZoom !== undefined) await setBrowserZoom(originalZoom).catch(error=>console.error("Could not restore test-profile zoom:", error.message));
  if (settingsTarget) await send("Target.closeTarget", { targetId: settingsTarget }).catch(()=>{});
  await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }).catch(()=>{});
  socket.close();
  await fetch(`${debug}/json/close/${target.id}`).catch(()=>{});
}
