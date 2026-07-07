var Rt = Object.defineProperty;
var St = (t, e, n) => e in t ? Rt(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var S = (t, e, n) => (St(t, typeof e != "symbol" ? e + "" : e, n), n), Y = (t, e, n) => {
  if (!e.has(t))
    throw TypeError("Cannot " + n);
};
var f = (t, e, n) => (Y(t, e, "read from private field"), n ? n.call(t) : e.get(t)), M = (t, e, n) => {
  if (e.has(t))
    throw TypeError("Cannot add the same private member more than once");
  e instanceof WeakSet ? e.add(t) : e.set(t, n);
}, O = (t, e, n, o) => (Y(t, e, "write to private field"), o ? o.call(t, n) : e.set(t, n), n);
var h, I, v;
class Ot {
  constructor(e, n) {
    M(this, h, void 0);
    M(this, I, []);
    M(this, v, void 0);
    S(this, "maxWidth", 0);
    S(this, "maxHeight", 0);
    O(this, h, e), O(this, v, n);
  }
  append(e) {
    f(this, I).push(e);
  }
  get id() {
    return f(this, h);
  }
  get width() {
    return f(this, I).length;
  }
  get data() {
    return f(this, v);
  }
  get children() {
    return f(this, I);
  }
  toJSON() {
    const e = {
      id: f(this, h),
      maxWidth: this.maxWidth,
      maxHeight: this.maxHeight,
      children: []
    };
    for (const n of this.children)
      e.children.push(n.toJSON());
    return e;
  }
}
h = new WeakMap(), I = new WeakMap(), v = new WeakMap();
function Bt(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const o of t) {
    const r = new Ot(o.id, o);
    e.set(o.id, r), o.parentId || n.push(r), o.parentId && e.has(o.parentId) && e.get(o.parentId).append(r);
  }
  return n;
}
function rt(t) {
  if (!t.children.length)
    return 1;
  let e = 0;
  for (const n of t.children)
    e += rt(n);
  return t.maxWidth = e, t.maxWidth;
}
function it(t) {
  if (!t)
    return 0;
  let e = 0;
  for (const n of t.children)
    e = Math.max(it(n), e);
  return t.maxHeight = e, t.maxHeight + 1;
}
const B = {
  convertFromParent: Bt,
  setMaxWidth: rt,
  setMaxHeight: it
}, x = {
  regular: { family: "Inter", style: "Regular" },
  medium: { family: "Inter", style: "Medium" },
  bold: { family: "Inter", style: "Bold" }
}, Vt = '<svg width="128" height="32" viewBox="0 0 128 32" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_2072_1735)"><rect x="1" y="1" width="35" height="18" rx="2" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2" stroke-linecap="round"></rect><rect x="46" y="1" width="36" height="18" rx="2" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2" stroke-linecap="round"></rect><rect x="92" y="1" width="35" height="18" rx="2" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2" stroke-linecap="round"></rect><path d="M1 26L36 26" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M92 26L127 26" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M1 31L29 31" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M46 26L82 26" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M92 31L120 31" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M46 31L74 31" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></g><defs><clipPath id="clip0_2072_1735"><rect width="128" height="32" fill="currentColor"></rect></clipPath></defs></svg>';
async function Wt(t) {
  let e = Vt;
  try {
    const n = await fetch(t);
    n.status !== 404 && (e = await n.text());
  } catch (n) {
    console.log(n);
  }
  return e;
}
async function Gt(t) {
  const e = {}, n = {};
  for (const r of t)
    for (const i of r.blocks)
      if (i.wireframe)
        for (const a of i.wireframe.split(","))
          e[a] = `https://octopus.do/static/wireframes/${a}.svg`;
  const o = (r) => Wt(e[r]).then((i) => n[r] = i);
  return await Promise.all(Object.keys(e).map(o)), n;
}
const Ut = {
  load: Gt
}, at = {
  svg: {}
};
function Dt(t) {
  let e, n, o;
  if (t.match(/^rgb/)) {
    const [i, a, s] = t.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/);
    e = i, n = a, o = s;
  } else
    t = +`0x${t.slice(1).replace(t.length < 5 && /./g, "$&$&")}`, e = t >> 16, n = t >> 8 & 255, o = t & 255;
  return Math.sqrt(0.299 * (e * e) + 0.587 * (n * n) + 0.114 * (o * o)) > 205 ? "light" : "dark";
}
function g(t) {
  try {
    return figma.util.solidPaint(t);
  } catch (e) {
    return console.log("error no color", e), figma.util.solidPaint("#2F7FEF");
  }
}
function p(t) {
  return {
    solidColor: g(t),
    color: t
  };
}
function V(t, e) {
  return t === "blueprint" ? p(e) : Dt(e) === "light" ? p("#4D607C") : p("#fff");
}
function W(t, e) {
  return t === "blueprint" ? null : g(e);
}
function jt(t) {
  const e = {
    name: t,
    fillColor: g("#ffffff"),
    canvasColor: null,
    lineColor: p("#2F7FEF"),
    getBlockColor: (n) => V("light", n),
    getBlockFillsColor: (n) => W("light", n)
  };
  return t === "dark" ? {
    name: t,
    fillColor: g("#445670"),
    canvasColor: g("#445670"),
    lineColor: p("#68A5FB"),
    getBlockColor: (n) => V("dark", n),
    getBlockFillsColor: (n) => W("dark", n)
  } : t === "blueprint" ? {
    name: t,
    lineColor: p("#2F7FEF"),
    canvasColor: null,
    fillColor: g("#fff"),
    blockDividerColor: p("#2F7FEF80"),
    getBlockColor: (n) => V("blueprint", n),
    getBlockFillsColor: (n) => W("blueprint", n)
  } : e;
}
const H = {
  getColor: g,
  create: jt
};
function $t(t, { color: e }) {
  const n = at.svg[t].replaceAll("currentColor", e), o = figma.createNodeFromSvg(n), r = o.children[0];
  r.name = "wireframe";
  const i = 128, a = i / o.width, s = o.height * a;
  return o.resize(i, s), o;
}
function Z() {
  const t = figma.createFrame();
  return t.fills = [], t.layoutMode = "VERTICAL", t.layoutSizingVertical = "HUG", t.layoutSizingHorizontal = "FIXED", t.counterAxisAlignItems = "CENTER", t.resizeWithoutConstraints(160, 1), t.horizontalPadding = 8, t.paddingTop = 10, t.paddingBottom = 10, t.cornerRadius = 8, t.strokeWeight = 2, t;
}
function qt(t, { parent: e, color: n }) {
  const o = figma.createFrame();
  o.fills = [], o.name = "title", e.appendChild(o), o.layoutMode = "VERTICAL", o.layoutSizingHorizontal = "FILL", o.layoutSizingVertical = "HUG";
  const r = figma.createText();
  return o.appendChild(r), t && t.length ? r.characters = t.trim() : r.characters = "Page", r.fontSize = 14, r.letterSpacing = {
    value: -0.15,
    unit: "PIXELS"
  }, r.fontName = x.bold, r.fills = [H.getColor(n)], r.layoutAlign = "STRETCH", {
    titleNode: o,
    titleText: r
  };
}
function Kt(t, e, { parent: n, theme: o }) {
  const r = figma.createFrame();
  r.fills = [], n.appendChild(r), r.layoutMode = "VERTICAL", r.counterAxisAlignItems = "CENTER", r.layoutSizingHorizontal = "FILL", r.paddingTop = 2;
  const i = figma.createText();
  r.appendChild(i), i.fontSize = 12, i.lineHeight = { value: 16, unit: "PIXELS" }, i.letterSpacing = {
    value: -0.15,
    unit: "PIXELS"
  }, i.fontName = x.medium, i.fills = [o.getBlockColor(e).solidColor], i.characters = t, i.layoutAlign = "STRETCH";
}
function Xt(t, e, { parent: n, theme: o }) {
  const r = figma.createFrame();
  r.name = "wireframes", n.appendChild(r), r.layoutMode = "VERTICAL", r.counterAxisAlignItems = "CENTER", r.itemSpacing = 6, r.layoutSizingHorizontal = "FILL", r.fills = [], r.opacity = 0.5, r.paddingTop = 4, r.paddingBottom = 2;
  for (const i of t) {
    const a = $t(i, { color: o.getBlockColor(e).color });
    r.appendChild(a);
  }
}
function Yt(t, e, { parent: n, theme: o }) {
  const r = figma.createFrame();
  n.appendChild(r), r.layoutMode = "VERTICAL", r.layoutSizingHorizontal = "FILL", r.counterAxisAlignItems = "CENTER", r.name = "block-container", r.paddingTop = 1, r.fills = [];
  const i = figma.createFrame();
  i.name = "block-divider", r.appendChild(i), i.resize(r.width - 16, 1), i.fills = [], o.blockDividerColor && e > 0 && (i.strokes = [o.blockDividerColor.solidColor], i.strokeRightWeight = 0, i.strokeLeftWeight = 0, i.strokeTopWeight = 1, i.strokeBottomWeight = 0);
  const a = figma.createFrame();
  r.appendChild(a), a.name = "block", a.layoutMode = "VERTICAL", a.counterAxisAlignItems = "CENTER", a.layoutSizingHorizontal = "FILL", a.horizontalPadding = 8, a.cornerRadius = 2, a.paddingTop = 2, a.paddingBottom = 4;
  const s = o.getBlockFillsColor(t.color);
  a.fills = s ? [s] : [], t.name && Kt(t.name, t.color, { parent: a, theme: o });
  const l = t.wireframe ? t.wireframe.split(",") : [];
  l.length && Xt(l, t.color, { parent: a, theme: o });
}
function Zt(t, { parent: e, theme: n }) {
  const o = figma.createFrame();
  e.appendChild(o), o.name = "body", o.layoutMode = "VERTICAL", o.counterAxisAlignItems = "CENTER", o.paddingTop = 9, o.layoutSizingHorizontal = "FILL", o.fills = [];
  for (const [r, i] of t.entries())
    Yt(i, r, { parent: o, theme: n });
}
function Jt() {
  const t = figma.createFrame();
  return t.layoutMode = "VERTICAL", t.layoutSizingVertical = "HUG", t.layoutSizingHorizontal = "HUG", t.counterAxisAlignItems = "CENTER", t.clipsContent = !1, t.fills = [], t;
}
function Qt(t, { layout: e, theme: n }) {
  const o = Jt(), r = Z();
  r.fills = [n.fillColor], o.appendChild(r), r.name = t.title, r.strokes = [H.getColor(t.color)];
  const { titleText: i } = qt(t.title, { parent: r, color: t.color });
  if (i.textAlignHorizontal = "CENTER", t.frameType === "frame" && (r.dashPattern = [4, 4]), t.frameType === "ghost")
    return e === "vertical" && (i.textAlignHorizontal = "LEFT"), o.fills = [], r.strokes = [], r.fills = [], o;
  if (t.blocks.length)
    Zt(t.blocks, { parent: r, theme: n });
  else {
    const a = figma.createFrame();
    a.fills = [], r.appendChild(a), a.resize(a.width, 31), a.layoutSizingHorizontal = "FILL";
  }
  if (t.frameType === "stack") {
    const a = Z();
    a.fills = [n.fillColor], a.resize(a.width, o.height), a.strokes = [H.getColor(t.color)], o.layoutMode = "NONE", o.insertChild(0, a), a.x = 5, a.y = 5;
  }
  return o;
}
const L = {
  draw: Qt
};
function te({ parent: t, theme: e }) {
  const n = figma.createLine();
  n.resize(16, 0), n.strokeWeight = 2, n.strokes = [e.lineColor.solidColor], t.appendChild(n);
}
function ee({ parent: t, align: e, paddingLeft: n = 0, theme: o }) {
  const r = figma.createFrame();
  t.appendChild(r), r.layoutMode = "VERTICAL", r.layoutSizingHorizontal = "FILL", r.layoutSizingVertical = "HUG", r.fills = [], r.counterAxisAlignItems = e, r.paddingLeft = n;
  const i = figma.createLine();
  i.resize(16, 0), i.rotation = 90, i.strokeWeight = 2, i.strokes = [o.lineColor.solidColor], r.appendChild(i);
}
function ne({ parent: t, padLeft: e, padBottom: n, theme: o }) {
  const r = figma.createFrame();
  t.insertChild(0, r), r.name = "splitter", r.fills = [], r.layoutMode = "VERTICAL", r.layoutSizingHorizontal = "HUG", r.layoutSizingVertical = "FILL", r.primaryAxisAlignItems = "MIN", r.paddingLeft = e, r.paddingBottom = n;
  const i = figma.createLine();
  return r.appendChild(i), i.strokeWeight = 2, i.rotation = 90, i.layoutSizingVertical = "FILL", i.strokes = [o.lineColor.solidColor], r;
}
function oe({ parent: t, center: e = !0, padLeft: n, padRight: o, theme: r }) {
  const i = figma.createFrame();
  t.appendChild(i), i.name = "splitter", i.fills = [], i.layoutMode = "VERTICAL", i.layoutSizingHorizontal = "FILL", i.layoutSizingVertical = "HUG", e ? i.counterAxisAlignItems = "CENTER" : i.paddingLeft = 16;
  const a = figma.createLine();
  i.appendChild(a), a.resize(16, 0), a.rotation = 90, a.strokeWeight = 2, a.strokes = [r.lineColor.solidColor];
  const s = figma.createFrame();
  i.appendChild(s), s.clipsContent = !1, s.fills = [], s.layoutMode = "VERTICAL", s.layoutSizingHorizontal = "FILL", s.layoutSizingVertical = "HUG", s.counterAxisAlignItems = "CENTER", s.paddingLeft = n, s.paddingRight = o;
  const l = figma.createLine();
  s.appendChild(l), l.layoutSizingHorizontal = "FILL", l.strokeWeight = 2, l.strokes = [r.lineColor.solidColor];
}
const _ = {
  drawVConnector: ee,
  drawHConnector: te,
  drawVerticalSplitter: ne,
  drawHorizontalSplitter: oe
};
function re(t, { drawFunc: e, theme: n }) {
  const o = {};
  for (const i of t) {
    const a = i.data.sectionId || "", s = i.data.sectionTitle || "";
    o[a] || (o[a] = {
      roots: [],
      name: s
    }), o[a].roots.push(i);
  }
  const r = figma.createFrame();
  r.verticalPadding = 20, r.horizontalPadding = 20, n.canvasColor ? r.fills = [n.canvasColor] : r.fills = [], r.layoutMode = "VERTICAL", r.layoutSizingHorizontal = "HUG", r.counterAxisAlignItems = "CENTER", r.itemSpacing = 100, r.clipsContent = !1, Object.keys(o).forEach((i) => {
    const a = figma.createFrame();
    r.appendChild(a), a.fills = [], a.name = o[i].name, a.layoutMode = "HORIZONTAL", a.layoutSizingVertical = "HUG", a.primaryAxisAlignItems = "CENTER", a.itemSpacing = 20, a.clipsContent = !1;
    for (const s of o[i].roots)
      a.appendChild(e(s));
  });
}
const st = {
  draw: re
};
function ie() {
  const t = figma.createFrame();
  return t.fills = [], t.layoutMode = "VERTICAL", t.layoutSizingHorizontal = "HUG", t.counterAxisAlignItems = "CENTER", t.clipsContent = !1, t;
}
function ae() {
  const t = figma.createFrame();
  return t.fills = [], t.layoutMode = "HORIZONTAL", t.layoutSizingVertical = "HUG", t.primaryAxisAlignItems = "CENTER", t.itemSpacing = 40, t.clipsContent = !1, t;
}
const J = (t, e) => t.children[e].maxWidth > 0 ? (t.children[e].maxWidth * 160 + (t.children[e].maxWidth - 1) * 40) / 2 : 80;
function lt(t, { level: e, theme: n }) {
  const o = ie();
  e > 0 && _.drawVConnector({ parent: o, align: "CENTER", theme: n });
  const r = L.draw(t.data, { layout: "default", theme: n });
  if (o.appendChild(r), t.children.length) {
    const i = J(t, 0) - 2, a = J(t, t.children.length - 1);
    t.children.length > 1 && _.drawHorizontalSplitter({ parent: o, padLeft: i, padRight: a, theme: n });
    const s = ae();
    o.appendChild(s);
    for (const l of t.children) {
      const c = lt(l, { level: e + 1, theme: n });
      s.appendChild(c);
    }
  }
  return o;
}
function se(t, { theme: e }) {
  st.draw(t, { theme: e, drawFunc: (n) => lt(n, { level: 0, theme: e }) });
}
const le = {
  startDraw: se
};
function ce() {
  const t = figma.createFrame();
  return t.name = "row", t.fills = [], t.layoutMode = "HORIZONTAL", t.layoutSizingVertical = "HUG", t.primaryAxisAlignItems = "CENTER", t.itemSpacing = 40, t.clipsContent = !1, t;
}
function Q() {
  const t = figma.createFrame();
  return t.name = "column", t.fills = [], t.layoutMode = "VERTICAL", t.layoutSizingHorizontal = "HUG", t.layoutSizingVertical = "HUG", t.clipsContent = !1, t;
}
function de() {
  const t = figma.createFrame();
  return t.name = "Node Wrapper", t.fills = [], t.layoutMode = "HORIZONTAL", t.layoutSizingVertical = "HUG", t.layoutSizingHorizontal = "HUG", t.primaryAxisAlignItems = "MIN", t.clipsContent = !1, t;
}
function ue(t, { level: e, theme: n }) {
  if (e === 1) {
    const o = figma.createFrame();
    o.fills = [], o.layoutMode = "VERTICAL", o.layoutSizingHorizontal = "HUG", _.drawVConnector({ parent: o, align: "MIN", paddingLeft: 16, theme: n });
    const r = L.draw(t, { layout: "vertical", theme: n });
    return o.appendChild(r), o.clipsContent = !1, o;
  }
  if (e > 1) {
    const o = figma.createFrame();
    o.fills = [], o.layoutMode = "HORIZONTAL", o.counterAxisAlignItems = "CENTER", o.layoutSizingHorizontal = "HUG", o.layoutSizingVertical = "HUG", o.paddingTop = 32, _.drawHConnector({ parent: o, theme: n });
    const r = L.draw(t, { layout: "vertical", theme: n });
    return o.appendChild(r), o;
  }
  return L.draw(t, { layout: "vertical", theme: n });
}
function G(t, { level: e, theme: n }) {
  const o = Q(), r = ue(t.data, { level: e, theme: n });
  if (o.appendChild(r), r.name = e.toString(), t.children.length)
    if (e === 0) {
      const i = ce();
      _.drawHorizontalSplitter({
        parent: o,
        center: !1,
        padLeft: 0,
        padRight: t.children[t.children.length - 1].maxHeight * 32 + 160 - 16,
        theme: n
      }), o.name = `${t.children[t.children.length - 1].maxHeight}-height`, o.appendChild(i);
      for (const a of t.children) {
        const { node: s } = G(a, { level: e + 1, theme: n });
        i.appendChild(s);
      }
    } else {
      const i = de(), a = Q();
      i.appendChild(a), o.appendChild(i);
      let s = 0;
      for (const [c, R] of t.children.entries()) {
        const { node: E, bottomGap: d } = G(R, {
          level: e + 1,
          theme: n
        });
        a.appendChild(E), c === t.children.length - 1 && (s = d);
      }
      const l = {
        parent: i,
        padLeft: 16 * (e > 1 ? 2 : 1),
        padBottom: s,
        theme: n
      };
      _.drawVerticalSplitter(l);
    }
  return {
    node: o,
    bottomGap: o.height - r.height + r.height / 2 - 16
  };
}
function fe(t, { theme: e }) {
  st.draw(t, {
    theme: e,
    drawFunc: (n) => {
      const { node: o } = G(n, { level: 0, theme: e });
      return o;
    }
  });
}
const ge = {
  startDraw: fe
}, pe = "https://share.octopus.do/figma", ct = "empty_block";
function dt(t) {
  const e = t.trim();
  if (!e.length)
    throw new Error("Project ID is required");
  const r = e.split("#")[0].split("?")[0].split("/").filter(Boolean), i = r[r.length - 1];
  if (i)
    return i;
  throw new Error("Could not extract project ID from URL");
}
function me(t) {
  const e = ut(t);
  return e.length ? e : [ct];
}
function ut(t) {
  return t ? t.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function j(t) {
  const e = t.blocks.map((o) => ({
    block: o,
    wireframes: ut(o.wireframe)
  }));
  return e.some((o) => o.wireframes.length) ? e.map((o) => ({
    block: o.block,
    wireframes: o.wireframes.length ? o.wireframes : [ct]
  })) : [];
}
function he(t) {
  return j(t).flatMap((e) => e.wireframes);
}
function Ie(t) {
  return t.pages.filter((e) => he(e).length);
}
function _e(t) {
  return t.pages.reduce((e, n, o) => {
    var a;
    const r = j(n), i = r.reduce(
      (s, l) => s + l.wireframes.length,
      0
    );
    return i && e.push({
      index: o,
      title: ((a = n.title) == null ? void 0 : a.trim()) || "",
      wireframeBlockCount: r.length,
      wireframeCount: i
    }), e;
  }, []);
}
function ye(t, e) {
  if (!e.length)
    return {
      project: t.project,
      pages: []
    };
  const n = new Set(e);
  return {
    project: t.project,
    pages: t.pages.filter((o, r) => n.has(r))
  };
}
class ft extends Error {
  constructor(e = "Project not found") {
    super(e), this.name = "HiFiPrototypeNotFoundError";
  }
}
async function Ce(t) {
  const e = dt(t), n = `${pe}/${encodeURIComponent(e)}`;
  try {
    const o = await fetch(n);
    if (o.status === 404)
      throw new ft();
    if (!o.ok)
      throw new Error(`Request failed with status ${o.status}`);
    return o.json();
  } catch (o) {
    throw console.log(o), o;
  }
}
const y = {
  fetchByUrl: Ce,
  getBlockWireframes: me,
  getPageRenderableBlocks: j,
  getProjectIdByUrl: dt,
  getImportablePages: Ie,
  getImportablePageSelections: _e,
  filterPagesByIndexes: ye,
  NotFoundError: ft
}, we = {
  nodeId: "131-1059"
}, Ee = {
  nodeId: "142-388"
}, Ne = {
  nodeId: "151-543"
}, Te = {
  nodeId: "195-3403"
}, be = {
  nodeId: "210-4394"
}, xe = {
  nodeId: "210-5131"
}, ve = {
  nodeId: "211-6249"
}, Ae = {
  nodeId: "211-6265"
}, ke = {
  nodeId: "216-2223"
}, Fe = {
  nodeId: "217-7419"
}, Me = {
  nodeId: "260-1214"
}, Le = {
  nodeId: "265-1143"
}, Pe = {
  nodeId: "266-1254"
}, He = {
  nodeId: "274-1256"
}, ze = {
  nodeId: "274-1637"
}, Re = {
  nodeId: "282-4438"
}, Se = {
  nodeId: "318-1442"
}, Oe = {
  nodeId: "333-9622"
}, Be = {
  nodeId: "327-5291"
}, Ve = {
  nodeId: "145-417"
}, We = {
  nodeId: "131-60"
}, Ge = {
  nodeId: "94-845"
}, Ue = {
  nodeId: "149-281"
}, De = {
  nodeId: "196-4725"
}, je = {
  nodeId: "210-5217"
}, $e = {
  nodeId: "211-5269"
}, qe = {
  nodeId: "211-6347"
}, Ke = {
  nodeId: "217-4894"
}, Xe = {
  nodeId: "261-1275"
}, Ye = {
  nodeId: "263-1109"
}, Ze = {
  nodeId: "266-1208"
}, Je = {
  nodeId: "266-1318"
}, Qe = {
  nodeId: "274-1314"
}, tn = {
  nodeId: "279-2026"
}, en = {
  nodeId: "318-1431"
}, nn = {
  nodeId: "326-2574"
}, on = {
  nodeId: "327-2787"
}, rn = {
  nodeId: "536-2705"
}, an = {
  nodeId: "150-331"
}, sn = {
  nodeId: "210-1973"
}, ln = {
  nodeId: "196-4619"
}, cn = {
  nodeId: "210-2290"
}, dn = {
  nodeId: "210-2763"
}, un = {
  nodeId: "210-3107"
}, fn = {
  nodeId: "210-4063"
}, gn = {
  nodeId: "211-6309"
}, pn = {
  nodeId: "280-2058"
}, mn = {
  nodeId: "266-1177"
}, hn = {
  nodeId: "267-2429"
}, In = {
  nodeId: "268-2480"
}, _n = {
  nodeId: "266-1917"
}, yn = {
  nodeId: "274-1324"
}, Cn = {
  nodeId: "318-1820"
}, wn = {
  nodeId: "322-1979"
}, En = {
  nodeId: "326-2675"
}, Nn = {
  nodeId: "327-5116"
}, Tn = {
  nodeId: "90-583",
  group: "navigation"
}, bn = {
  nodeId: "878-11868",
  group: "navigation"
}, xn = {
  nodeId: "461-5332",
  group: "navigation"
}, vn = {
  nodeId: "474-7554",
  group: "navigation"
}, An = {
  nodeId: "474-7988",
  group: "navigation"
}, kn = {
  nodeId: "476-2206",
  group: "navigation"
}, Fn = {
  nodeId: "476-3484",
  group: "navigation"
}, Mn = {
  nodeId: "90-582",
  group: "navigation"
}, Ln = {
  nodeId: "195-3461",
  group: "navigation"
}, Pn = {
  nodeId: "472-5834",
  group: "navigation"
}, Hn = {
  nodeId: "474-7616",
  group: "navigation"
}, zn = {
  nodeId: "474-8074",
  group: "navigation"
}, Rn = {
  nodeId: "738-4413",
  group: "navigation"
}, Sn = {
  nodeId: "479-3937",
  group: "navigation"
}, On = {
  nodeId: "151-1762",
  group: "navigation"
}, Bn = {
  nodeId: "195-3445",
  group: "navigation"
}, Vn = {
  nodeId: "460-5255",
  group: "navigation"
}, Wn = {
  nodeId: "474-7621",
  group: "navigation"
}, Gn = {
  nodeId: "474-8049",
  group: "navigation"
}, Un = {
  nodeId: "479-4750",
  group: "navigation"
}, Dn = {
  nodeId: "592-2865"
}, jn = {
  nodeId: "596-8572"
}, $n = {
  nodeId: "611-9052"
}, qn = {
  nodeId: "611-9314"
}, Kn = {
  nodeId: "611-9429"
}, Xn = {
  nodeId: "616-1942"
}, Yn = {
  nodeId: "617-3475"
}, Zn = {
  nodeId: "734-3936"
}, Jn = {
  nodeId: "733-2907"
}, Qn = {
  nodeId: "817-2327"
}, to = {
  nodeId: "817-2376"
}, eo = {
  nodeId: "789-4439"
}, no = {
  nodeId: "789-4489"
}, oo = {
  nodeId: "801-4693"
}, ro = {
  nodeId: "592-2905"
}, io = {
  nodeId: "593-8516"
}, ao = {
  nodeId: "607-8938"
}, so = {
  nodeId: "702-3169"
}, lo = {
  nodeId: "617-3641"
}, co = {
  nodeId: "617-3621"
}, uo = {
  nodeId: "617-2557"
}, fo = {
  nodeId: "705-3767"
}, go = {
  nodeId: "706-12756"
}, po = {
  nodeId: "817-2438"
}, mo = {
  nodeId: "817-2454"
}, ho = {
  nodeId: "822-2480"
}, Io = {
  nodeId: "805-4791"
}, _o = {
  nodeId: "803-4745"
}, yo = {
  nodeId: "543-2844"
}, Co = {
  nodeId: "603-8869"
}, wo = {
  nodeId: "611-9206"
}, Eo = {
  nodeId: "682-5564"
}, No = {
  nodeId: "882-12100"
}, To = {
  nodeId: "617-3717"
}, bo = {
  nodeId: "617-3743"
}, xo = {
  nodeId: "705-12690"
}, vo = {
  nodeId: "706-13900"
}, Ao = {
  nodeId: "899-2380"
}, ko = {
  nodeId: "782-3413"
}, Fo = {
  nodeId: "825-3891"
}, Mo = {
  nodeId: "805-4892"
}, Lo = {
  nodeId: "332-8644"
}, Po = {
  wide: we,
  double: Ee,
  triple: Ne,
  logos: Te,
  two_column_slider: be,
  carousel: xe,
  image: ve,
  cards_right: Ae,
  catalog: ke,
  text_and_video: Fe,
  features_double: Me,
  features_triple: Le,
  features_quarter: Pe,
  title_left: He,
  pie_chart: ze,
  map_3: Re,
  accordeon: Se,
  image_placeholder: Oe,
  title_and_paragraph: Be,
  text: Ve,
  text_double: We,
  text_triple: Ge,
  text_quarter: Ue,
  articles_3: De,
  articles: je,
  articles_2: $e,
  cards: qe,
  catalog_2: Ke,
  video: Xe,
  features: Ye,
  features_triple_center: Ze,
  team: Je,
  title_center: Qe,
  chart: tn,
  map: en,
  faq: nn,
  text_on_image_2: on,
  timeline_2: rn,
  hero_with_arrows: an,
  slider: sn,
  text_on_image: ln,
  table_2: cn,
  table: dn,
  table_row: un,
  image_right: fn,
  cards_left: gn,
  post_thread: pn,
  text_and_video_2: mn,
  bullet_points: hn,
  bullet_points_double: In,
  profile: _n,
  quote: yn,
  hierarchy_1: Cn,
  map_2: wn,
  accordeon_2: En,
  text_on_image_3: Nn,
  header_type_2: Tn,
  hamburger: bn,
  breadcrumbs: xn,
  divider: vn,
  back: An,
  table_of_contents: kn,
  footer_type_2: Fn,
  header: Mn,
  no_logo_navigation: Ln,
  mobile_top_bar: Pn,
  spacer: Hn,
  pagination: zn,
  timeline: Rn,
  footer: Sn,
  interface_header: On,
  hamburger_right: Bn,
  tabs: Vn,
  divider_dashed: Wn,
  forward: Gn,
  mobile_bottom_bar: Un,
  cta_right: Dn,
  text_and_form: jn,
  form: $n,
  form_3: qn,
  rating: Kn,
  dropdown: Xn,
  radio_buttons: Yn,
  filter: Zn,
  audio_player: Jn,
  left_button: Qn,
  store_buttons_2: to,
  language: eo,
  messengers: no,
  loading: oo,
  cta: ro,
  cta_2: io,
  sign_up: ao,
  steps: so,
  searchbar: lo,
  input: co,
  todo: uo,
  download: fo,
  calendar: go,
  button: po,
  store_buttons: mo,
  error_404: ho,
  social_buttons: Io,
  loading_2: _o,
  cta_left: yo,
  text_and_form_2: Co,
  text_and_sidebar_form: wo,
  product_card: Eo,
  newsletter: No,
  inputs: To,
  toggle: bo,
  upload_button: xo,
  pricing: vo,
  right_button: Ao,
  invoice: ko,
  qr_code: Fo,
  app_store_buttons: Mo,
  empty_block: Lo
}, $ = Po, gt = "Wireframes";
let P = null;
function C(t) {
  return t.trim().toLowerCase();
}
function tt(t) {
  return C(t);
}
function q(t) {
  return C(t);
}
function pt(t) {
  const e = (t == null ? void 0 : t.trim()) || "";
  return e.length ? e : null;
}
function Ho() {
  return $;
}
function zo() {
  return gt;
}
function A(t) {
  return $[q(t)] || null;
}
function mt(t) {
  const e = t.trim();
  if (!e.length)
    return null;
  const n = e.indexOf("node-id="), r = (n >= 0 ? e.slice(n + 8).split("&")[0].split("#")[0] : e).replace(/%3A/gi, ":").replace(/%2D/gi, "-").trim();
  return !r.length || !/^\d+(?::|-)\d+$/.test(r) ? null : r.replaceAll("-", ":");
}
function ht(t) {
  const e = A(t);
  return mt((e == null ? void 0 : e.nodeId) || (e == null ? void 0 : e.componentId) || "");
}
function It(t) {
  var e;
  return pt((e = A(t)) == null ? void 0 : e.componentName);
}
function _t(t) {
  var e, n;
  return ((n = pt((e = A(t)) == null ? void 0 : e.group)) == null ? void 0 : n.toLowerCase()) || null;
}
function Ro(t) {
  return "children" in t;
}
function So(t) {
  return "name" in t;
}
function yt(t) {
  return (t == null ? void 0 : t.type) === "COMPONENT" || (t == null ? void 0 : t.type) === "COMPONENT_SET";
}
function K(t, e, n = []) {
  return e(t) && n.push(t), Ro(t) && t.children.forEach((o) => K(o, e, n)), n;
}
async function Ct() {
  return await figma.loadAllPagesAsync(), K(
    figma.root,
    (t) => So(t) && C(t.name) === C(gt)
  );
}
const Oo = 4;
async function Bo() {
  const t = Object.values($).slice(0, Oo).map((n) => mt(n.nodeId || n.componentId || "")).filter((n) => n !== null);
  return t.length ? (await Promise.all(t.map((n) => figma.getNodeByIdAsync(n)))).some((n) => yt(n)) : !1;
}
async function Vo() {
  const t = /* @__PURE__ */ new Map(), e = await Ct(), n = [];
  for (const o of e) {
    const r = K(o, (i) => i.type === "COMPONENT" || i.type === "COMPONENT_SET");
    n.push(...r);
  }
  for (const o of n) {
    const r = C(o.name), i = t.get(r) || [];
    i.push(o), t.set(r, i);
  }
  return t;
}
async function wt() {
  return P || (P = Vo()), P;
}
function Wo() {
  P = null;
}
async function Et(t) {
  return (await wt()).get(C(t)) || [];
}
async function Nt(t) {
  const e = await figma.getNodeByIdAsync(t);
  return yt(e) ? e : null;
}
async function Tt(t) {
  const e = q(t);
  if (!A(e))
    return {
      status: "missing-mapping",
      key: e
    };
  const o = ht(e), r = It(e), i = _t(e);
  if (o) {
    const s = await Nt(o);
    return s ? {
      status: "resolved",
      key: e,
      nodeId: o,
      componentName: r || s.name,
      group: i,
      node: s
    } : {
      status: "missing-component",
      key: e,
      nodeId: o,
      componentName: r
    };
  }
  if (!r)
    return {
      status: "missing-mapping",
      key: e
    };
  const a = await Et(r);
  return a.length ? a.length > 1 ? {
    status: "ambiguous-component",
    key: e,
    nodeId: null,
    componentName: r,
    nodes: a
  } : {
    status: "resolved",
    key: e,
    nodeId: a[0].id,
    componentName: r,
    group: i,
    node: a[0]
  } : {
    status: "missing-component",
    key: e,
    nodeId: null,
    componentName: r
  };
}
function Go(t) {
  return t.type === "COMPONENT_SET" ? t : t.parent && t.parent.type === "COMPONENT_SET" ? t.parent : null;
}
function bt(t, e) {
  const n = Go(t);
  if (!n)
    return null;
  const o = tt(e);
  for (const [r, i] of Object.entries(n.variantGroupProperties)) {
    const a = i.values.find((s) => tt(s) === o);
    if (a)
      return {
        propertyName: r,
        value: a
      };
  }
  return null;
}
function xt(t, e = {}) {
  const n = t.type === "COMPONENT_SET" ? t.defaultVariant.createInstance() : t.createInstance();
  if (e.variantValue) {
    const o = bt(t, e.variantValue);
    o && n.setProperties({
      [o.propertyName]: o.value
    });
  }
  return n;
}
async function Uo(t) {
  const e = await Tt(t);
  return e.status !== "resolved" ? null : xt(e.node);
}
const w = {
  createInstance: xt,
  createMappedInstance: Uo,
  findComponentById: Nt,
  findComponentsByName: Et,
  getNodeId: ht,
  getComponentIndex: wt,
  getComponentName: It,
  getEntry: A,
  getGroup: _t,
  getKey: q,
  getLibraryName: zo,
  getLibraryRoots: Ct,
  getMap: Ho,
  getVariantPropertyMatch: bt,
  hasLibraryComponents: Bo,
  invalidateComponentIndex: Wo,
  resolveComponent: Tt
}, U = 1440, D = 390, vt = 100, At = 400, Do = 240, jo = 4, $o = 0.85, qo = "Block title", Ko = "Brand name", Xo = "Block title", Yo = "navigation", Zo = /* @__PURE__ */ new Set(["title_and_paragraph"]);
function kt(t) {
  const e = t.trim();
  return e.length ? e : "Page";
}
function Jo(t) {
  return `${kt(t)} / Desktop`;
}
function Qo(t) {
  return `${kt(t)} / Mobile`;
}
function z(t) {
  return t.trim().toLowerCase();
}
function tr(t) {
  var e;
  return ((e = t.name) == null ? void 0 : e.trim()) || "";
}
function er(t) {
  var e, n;
  return ((n = (e = t.project) == null ? void 0 : e.name) == null ? void 0 : n.trim()) || "";
}
function et(t, e) {
  const n = figma.createFrame();
  return n.name = t, n.fills = [], n.layoutMode = "VERTICAL", n.layoutSizingHorizontal = "FIXED", n.layoutSizingVertical = "HUG", n.counterAxisAlignItems = "MIN", n.primaryAxisAlignItems = "MIN", n.itemSpacing = 0, n.paddingTop = 0, n.paddingRight = 0, n.paddingBottom = 0, n.paddingLeft = 0, n.clipsContent = !1, n.resizeWithoutConstraints(e, 1), n;
}
function nr(t) {
  !t.parent || t.parent.type !== "FRAME" || t.parent.layoutMode === "NONE" || (t.layoutSizingHorizontal = "FILL", t.layoutAlign = "STRETCH");
}
function or(t, e) {
  return t.findAll(
    (n) => n.type === "TEXT" && z(n.name) === z(e)
  );
}
function rr(t) {
  return t.findAll(
    (e) => e.type === "INSTANCE" && z(e.name) === z(Xo)
  );
}
function ir(t) {
  return (t.characters.length ? t.getRangeAllFontNames(0, t.characters.length) : t.fontName === figma.mixed ? [] : [t.fontName]).filter(
    (n, o, r) => r.findIndex((i) => i.family === n.family && i.style === n.style) === o
  );
}
async function ar(t) {
  const e = ir(t);
  for (const n of e)
    await figma.loadFontAsync(n);
}
async function Ft(t, e, n, o) {
  if (!n.length)
    return;
  const r = or(t, e);
  for (const i of r)
    try {
      await ar(i), i.characters = n;
    } catch (a) {
      console.log({
        status: o,
        value: n,
        nodeName: i.name
      }), console.log(a);
    }
}
async function sr(t, e) {
  await Ft(t, qo, e, "block-title-update-failed");
}
async function lr(t, e) {
  await Ft(t, Ko, e, "brand-name-update-failed");
}
function cr(t) {
  const e = rr(t);
  for (const n of e)
    n.visible = !1;
}
function dr(t) {
  return (t == null ? void 0 : t.group) === Yo;
}
function Mt(t, e) {
  return t === 0 || dr(e);
}
function ur(t, e, n) {
  return Mt(e, n) ? !1 : !Zo.has(t.key);
}
function fr(t) {
  const e = t * (U + D), n = t * vt, o = (t - 1) * At;
  return e + n + o;
}
function gr() {
  return new Promise((t) => {
    setTimeout(t, 0);
  });
}
function pr() {
  let t = 0;
  return async (e = !1) => {
    t += 1, !(!e && t % jo !== 0) && await gr();
  };
}
function mr(t) {
  const e = figma.currentPage.children;
  if (!e.length)
    return {
      x: figma.viewport.center.x - t / 2,
      y: figma.viewport.center.y
    };
  const n = Math.max(...e.map((r) => r.x + r.width)), o = Math.min(...e.map((r) => r.y));
  return {
    x: n + Do,
    y: o
  };
}
async function nt(t, e, n, o, r, i) {
  i != null && i.variantValue && (w.getVariantPropertyMatch(e.node, i.variantValue) || console.log({
    status: "missing-variant",
    key: e.key,
    nodeId: e.nodeId,
    componentName: e.componentName,
    variantValue: i.variantValue
  }));
  const a = w.createInstance(e.node, i);
  return t.appendChild(a), nr(a), await lr(a, o), Mt(r, i == null ? void 0 : i.previousResolved) ? (await sr(a, n), a) : (ur(e, r, i == null ? void 0 : i.previousResolved) && cr(a), a);
}
async function hr(t) {
  w.invalidateComponentIndex();
  const e = [], n = y.getImportablePages(t), o = er(t);
  let r = !1;
  if (!n.length)
    return e;
  const i = fr(n.length), { x: a, y: s } = mr(i);
  let l = a;
  const c = pr(), R = figma.skipInvisibleInstanceChildren;
  figma.skipInvisibleInstanceChildren = !0;
  try {
    for (const E of n) {
      const d = et(Jo(E.title), U), X = [];
      d.x = l, d.y = s, figma.currentPage.appendChild(d), e.push(d), await c(!0);
      const m = et(Qo(E.title), D);
      l += U + vt, m.x = l, m.y = s, figma.currentPage.appendChild(m), e.push(m), l += D + At, await c(!0), r || (figma.viewport.scrollAndZoomIntoView([d, m]), figma.viewport.zoom *= $o, r = !0);
      for (const { block: N, wireframes: k } of y.getPageRenderableBlocks(E)) {
        const F = tr(N), u = [];
        for (const [Pt, Ht] of k.entries()) {
          const T = await w.resolveComponent(Ht);
          if (T.status !== "resolved") {
            console.log(T);
            continue;
          }
          console.log(T.node);
          const zt = u[u.length - 1] || null;
          u.push(T), await nt(d, T, F, o, Pt, {
            previousResolved: zt
          }), await c();
        }
        u.length && X.push({
          title: F,
          resolvedComponents: u
        });
      }
      for (const N of X)
        for (const [k, F] of N.resolvedComponents.entries()) {
          const u = N.resolvedComponents[k - 1] || null;
          await nt(m, F, N.title, o, k, {
            previousResolved: u,
            variantValue: "Mobile"
          }), await c();
        }
    }
  } finally {
    figma.skipInvisibleInstanceChildren = R;
  }
  return e;
}
const Ir = {
  draw: hr
}, Lt = 280;
let b = null;
async function ot(t, e = !1) {
  const n = y.getProjectIdByUrl(t);
  if (!e && (b == null ? void 0 : b.projectId) === n)
    return b.response;
  const o = await y.fetchByUrl(t);
  return b = {
    projectId: n,
    response: o
  }, o;
}
async function _r(t) {
  console.log("Import Started...");
  const e = figma.notify("Importing Hi-Fi prototype...", { timeout: 3e4 });
  try {
    return await Ir.draw(t), console.log("Imported successfully."), !0;
  } catch (n) {
    return console.error(n), !1;
  } finally {
    e.cancel();
  }
}
function yr(t) {
  if (!t.pages.length)
    return;
  const e = t.pages.filter((r) => r.tabId === t.pages[0].tabId), n = B.convertFromParent(e);
  n.forEach((r) => B.setMaxWidth(r)), n.forEach((r) => B.setMaxHeight(r));
  const o = H.create(t.project.theme);
  t.project.layout === "vertical" ? ge.startDraw(n, { theme: o }) : le.startDraw(n, { theme: o });
}
figma.ui.onmessage = async ({ type: t, value: e }) => {
  var n;
  if (t === "notify" && figma.notify(e), t === "resize") {
    figma.ui.resize(Lt, Number(e));
    return;
  }
  if (t === "open-external-url") {
    figma.openExternal(e);
    return;
  }
  if (t === "close-plugin") {
    figma.closePlugin();
    return;
  }
  if (t === "wireframes-scan") {
    const { url: o, force: r } = e;
    try {
      const i = await ot(o, !!r), a = i.pages.map((l, c) => Object.assign({}, l, { _index: c })), s = ((n = i.project) == null ? void 0 : n.name) || "";
      figma.ui.postMessage({ type: "wireframes-pages", value: { url: o, pages: a, projectName: s } }, { origin: "*" });
    } catch (i) {
      console.error(i);
      const a = i instanceof y.NotFoundError ? "not-found" : "generic";
      figma.ui.postMessage({ type: "wireframes-pages-error", value: { url: o, reason: a } }, { origin: "*" });
    }
    return;
  }
  if (t === "wireframes-import") {
    const { url: o, selectedPageIndexes: r = [] } = e;
    if (figma.ui.postMessage({ type: "loading", value: { text: "Generating wireframes" } }, { origin: "*" }), !r.length) {
      figma.ui.postMessage({ type: "loading", value: !1 }, { origin: "*" });
      return;
    }
    let i;
    try {
      i = await ot(o);
    } catch (l) {
      console.error(l), figma.ui.postMessage({ type: "wireframes-import-error" }, { origin: "*" });
      return;
    }
    const a = y.filterPagesByIndexes(i, r);
    await _r(a) ? figma.ui.postMessage({ type: "wireframes-import-success" }, { origin: "*" }) : figma.ui.postMessage({ type: "wireframes-import-error" }, { origin: "*" });
    return;
  }
  if (t === "import") {
    figma.ui.postMessage({ type: "loading", value: { text: "Generating sitemap" } }, { origin: "*" });
    const { json: o } = e;
    try {
      at.svg = await Ut.load(o.pages), yr(o), figma.ui.postMessage({ type: "sitemap-import-success" }, { origin: "*" });
    } catch (r) {
      console.error(r), figma.ui.postMessage({ type: "sitemap-import-error" }, { origin: "*" });
    }
  }
};
async function Cr() {
  try {
    return (await w.getLibraryRoots()).length === 0 ? !1 : await w.hasLibraryComponents();
  } catch (t) {
    return console.error(t), !1;
  }
}
async function wr() {
  const t = Promise.all([
    figma.loadFontAsync(x.regular),
    figma.loadFontAsync(x.bold),
    figma.loadFontAsync(x.medium)
  ]), e = Cr();
  await t, figma.showUI(__html__, { width: Lt, height: 304 }), e.then((n) => {
    figma.ui.postMessage({ type: "wireframes-library-status", value: { hasLibrary: n } }, { origin: "*" });
  });
}
wr();
