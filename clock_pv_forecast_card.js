var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/@lit/reactive-element/css-tag.js
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e4, o5) {
    if (this._$cssResult$ = true, o5 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e4;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e4 = void 0 !== s4 && 1 === s4.length;
      e4 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e4 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e4) => {
  const o5 = 1 === t3.length ? t3[0] : e4.reduce((e5, s4, o6) => e5 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o6 + 1], t3[0]);
  return new n(o5, t3, s);
};
var S = (s4, o5) => {
  if (e) s4.adoptedStyleSheets = o5.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e4 of o5) {
    const o6 = document.createElement("style"), n4 = t.litNonce;
    void 0 !== n4 && o6.setAttribute("nonce", n4), o6.textContent = e4.cssText, s4.appendChild(o6);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e4 = "";
  for (const s4 of t4.cssRules) e4 += s4.cssText;
  return r(e4);
})(t3) : t3;

// node_modules/@lit/reactive-element/reactive-element.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i5 = t3;
  switch (s4) {
    case Boolean:
      i5 = null !== t3;
      break;
    case Number:
      i5 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t3);
      } catch (t4) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i5) {
    const { get: e4, set: r4 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e4, set(s5) {
      const h3 = e4?.call(this);
      r4?.call(this, s5), this.requestUpdate(t3, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i5 of s4) this.createProperty(i5, t4[i5]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i5 = this._$Eu(t4, s4);
      void 0 !== i5 && this._$Eh.set(i5, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e4 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e4) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t3, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i5) {
    this._$AK(t3, i5);
  }
  _$ET(t3, s4) {
    const i5 = this.constructor.elementProperties.get(t3), e4 = this.constructor._$Eu(t3, i5);
    if (void 0 !== e4 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e4) : this.setAttribute(e4, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i5 = this.constructor, e4 = i5._$Eh.get(t3);
    if (void 0 !== e4 && this._$Em !== e4) {
      const t4 = i5.getPropertyOptions(e4), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e4;
      const r4 = h3.fromAttribute(s4, t4.type);
      this[e4] = r4 ?? this._$Ej?.get(e4) ?? r4, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i5, e4 = false, h3) {
    if (void 0 !== t3) {
      const r4 = this.constructor;
      if (false === e4 && (h3 = this[t3]), i5 ?? (i5 = r4.getPropertyOptions(t3)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r4._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e4, wrapped: h3 }, r4) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t3) && (this._$Ej.set(t3, r4 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r4) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e4 && this._$Em !== t3 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i5] of t4) {
        const { wrapped: t5 } = i5, e4 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e4 || this.C(s5, void 0, i5, e4);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t3, i5) => {
  const s4 = t3.length - 1, e4 = [];
  let n4, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t3[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n4 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n4 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n4 = void 0);
    const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e4.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e4];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i5 }, e4) {
    let r4;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
    if (this.el = _S.createElement(f3, e4), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r4 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r4.nodeType) {
        if (r4.hasAttributes()) for (const t4 of r4.getAttributeNames()) if (t4.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r4.getAttribute(t4).split(o3), e5 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e5[2], strings: s4, ctor: "." === e5[1] ? I : "?" === e5[1] ? L : "@" === e5[1] ? z : H }), r4.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r4.removeAttribute(t4));
        if (y2.test(r4.tagName)) {
          const t4 = r4.textContent.split(o3), i6 = t4.length - 1;
          if (i6 > 0) {
            r4.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r4.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r4.append(t4[i6], c3());
          }
        }
      } else if (8 === r4.nodeType) if (r4.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r4.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i5, s4 = t3, e4) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e4 ? s4._$Co?.[e4] : s4._$Cl;
  const o5 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o5 && (h3?._$AO?.(false), void 0 === o5 ? h3 = void 0 : (h3 = new o5(t3), h3._$AT(t3, s4, e4)), void 0 !== e4 ? (s4._$Co ?? (s4._$Co = []))[e4] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e4)), i5;
}
var R = class {
  constructor(t3, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e4 = (t3?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e4;
    let h3 = P.nextNode(), o5 = 0, n4 = 0, r4 = s4[0];
    for (; void 0 !== r4; ) {
      if (o5 === r4.index) {
        let i6;
        2 === r4.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r4.type ? i6 = new r4.ctor(h3, r4.name, r4.strings, this, t3) : 6 === r4.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r4 = s4[++n4];
      }
      o5 !== r4?.index && (h3 = P.nextNode(), o5++);
    }
    return P.currentNode = l2, e4;
  }
  p(t3) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i5, s4, e4) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e4, this._$Cv = e4?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i5 = this) {
    t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i5, _$litType$: s4 } = t3, e4 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e4) this._$AH.p(i5);
    else {
      const t4 = new R(e4, this), s5 = t4.u(this.options);
      t4.p(i5), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i5 = C.get(t3.strings);
    return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e4 = 0;
    for (const h3 of t3) e4 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e4], s4._$AI(h3), e4++;
    e4 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e4), i5.length = e4);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i5, s4, e4, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e4, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i5 = this, s4, e4) {
    const h3 = this.strings;
    let o5 = false;
    if (void 0 === h3) t3 = M(this, t3, i5, 0), o5 = !a2(t3) || t3 !== this._$AH && t3 !== E, o5 && (this._$AH = t3);
    else {
      const e5 = t3;
      let n4, r4;
      for (t3 = h3[0], n4 = 0; n4 < h3.length - 1; n4++) r4 = M(this, e5[s4 + n4], i5, n4), r4 === E && (r4 = this._$AH[n4]), o5 || (o5 = !a2(r4) || r4 !== this._$AH[n4]), r4 === A ? t3 = A : t3 !== A && (t3 += (r4 ?? "") + h3[n4 + 1]), this._$AH[n4] = r4;
    }
    o5 && !e4 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i5, s4, e4, h3) {
    super(t3, i5, s4, e4, h3), this.type = 5;
  }
  _$AI(t3, i5 = this) {
    if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e4 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e4);
    e4 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i5, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t3, i5, s4) => {
  const e4 = s4?.renderBefore ?? i5;
  let h3 = e4._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e4._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// node_modules/lit-element/lit-element.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t3 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t3.firstChild), t3;
  }
  update(t3) {
    const r4 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r4, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/lit-html/is-server.js
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */

// src/constants.js
var FORECAST_KEYS = ["entity_today", "entity_tomorrow", ...Array.from({ length: 11 }, (_2, i5) => `entity_day${i5 + 3}`)];
var LAYOUTS = {
  bars: {},
  columns: {},
  ring: {},
  range: {},
  suns: {},
  clock: { hourly: true, todayOnly: true },
  curve: { hourly: true, todayOnly: true },
  heatmap: { hourly: true },
  ridge: { hourly: true }
};
var DEFAULTS = {
  layout: "bars",
  forecast_color: null,
  range_low_attribute: "estimate10",
  range_high_attribute: "estimate90",
  best_hours: 3,
  animation_duration: "1s",
  bar_color_start: "#3498db",
  bar_color_end: "#2ecc71",
  bar_style: "gradient",
  bar_type: "smooth",
  color_thresholds: [{ value: 0, color: "#e74c3c" }, { value: 10, color: "#f1c40f" }, { value: 20, color: "#2ecc71" }],
  remaining_color_start: "#999999",
  remaining_color_end: "#cccccc",
  remaining_threshold: null,
  remaining_low_color_start: "#e74c3c",
  remaining_low_color_end: "#e67e22",
  remaining_blink: false,
  max_value: 100,
  weekday_format: "short",
  display_mode: "weekday",
  date_format: "short",
  relative_plus_one: false,
  day_column_width: "",
  entity_remaining: null,
  remaining_label: null,
  remaining_indicator: "bar",
  remaining_inverted: false,
  marker_color: "#2c3e50",
  gradient_fixed: false,
  show_tooltips: false,
  scale_mode: null,
  forecast_attribute: null,
  show_attribute_value: false,
  attribute_color: "#f39c12",
  bar_shape: "rounded",
  title: null,
  value_attribute: null,
  entity_actual_today: null,
  actual_label: null,
  actual_indicator: "bar",
  actual_color: "#8e44ad",
  value_font_size: null,
  day_font_size: null
};
function effectiveConfig(given) {
  const config = { ...DEFAULTS };
  for (const [key, value] of Object.entries(given)) if (value !== void 0) config[key] = value;
  if (!Object.keys(LAYOUTS).includes(config.layout)) config.layout = "bars";
  if (!config.scale_mode) config.scale_mode = config.layout === "bars" || given.max_value ? "fixed" : "auto";
  if (config.scale_mode === "daily" && config.layout !== "bars") config.scale_mode = "auto";
  if (!config.forecast_color) config.forecast_color = config.layout === "ring" ? "#2ecc71" : "#f39c12";
  return config;
}

// src/editor-text.js
var EDITOR_TEXT = {
  en: {
    daily: "With daily values",
    hourly: "With hourly values",
    kept: "Only settings that have an effect in this view are shown. All others stay saved.",
    add_threshold: "Add level",
    remove_threshold: "Remove level",
    sections: { sensors: "Sensors", labels: "Labels", scale: "Scale", look: "Look", today: "Actual and remaining", advanced: "Advanced" },
    layouts: {
      bars: ["Bars", "One row per day. The classic view."],
      columns: ["Columns", "The days side by side."],
      ring: ["Ring", "Progress of today, with small rings for the following days."],
      range: ["Range", "Low to high estimate per day. Needs attributes such as estimate10 and estimate90 from Solcast."],
      suns: ["Suns", "The larger the sun, the higher the yield. Very compact."],
      clock: ["Sun clock", "Today on a 24-hour dial with the best hours. Needs hourly values."],
      curve: ["Day curve", "Forecast and actual production over the day. Needs hourly values."],
      heatmap: ["Heatmap", "Days as rows, hours as columns. Good for planning. Needs hourly values."],
      ridge: ["Mountains", "The course of each day as a mountain. Needs hourly values."]
    },
    hourly_source: "Hourly values come from Solcast and Open-Meteo sensors directly. For other sensors, the card asks their integration.",
    options: {
      entity_today: ["Forecast today"],
      entity_tomorrow: ["Forecast tomorrow"],
      entity_day: ["Forecast day {n}"],
      entity_actual_today: ["Production today", "Energy counter that starts at 0 every day."],
      entity_remaining: ["Remaining forecast today"],
      title: ["Card title"],
      display_mode: ["Day label"],
      weekday_format: ["Weekday"],
      date_format: ["Date"],
      relative_plus_one: ['Show "+1d" instead of "Tomorrow"'],
      scale_mode: ["Top of the scale"],
      max_value: ["Maximum", "In the unit of the sensors. Grows with higher values."],
      bar_style: ["Coloring"],
      bar_color_start: ["Gradient from"],
      bar_color_end: ["Gradient to"],
      gradient_fixed: ["Gradient follows the scale", "Low values only show the first color."],
      forecast_color: ["Forecast color"],
      color_thresholds: ["Color levels", "From this value on, the color applies."],
      threshold_value: ["From"],
      threshold_color: ["Color"],
      bar_type: ["Fill"],
      bar_shape: ["Corners"],
      best_hours: ["Best hours to mark", "0 turns the mark off."],
      range_low_attribute: ["Attribute for the low value"],
      range_high_attribute: ["Attribute for the high value"],
      actual_indicator: ["Show production as"],
      actual_label: ["Label for production"],
      actual_color: ["Color for production"],
      remaining_indicator: ["Show remaining as"],
      remaining_label: ["Label for remaining"],
      remaining_inverted: ["Marker counts down"],
      marker_color: ["Marker color"],
      remaining_threshold: ["Warn at or below", "Empty: no warning."],
      remaining_blink: ["Blink when warning"],
      remaining_color_start: ["Remaining bar from"],
      remaining_color_end: ["Remaining bar to"],
      remaining_low_color_start: ["Warning color"],
      remaining_low_color_end: ["Warning color to"],
      value_attribute: ["Read the value from an attribute", "For example a Solcast site. Empty: the state of the sensor."],
      forecast_attribute: ["Mark an additional value", "Attribute shown as a line, e.g. estimate10."],
      show_attribute_value: ["Also show it as a number"],
      attribute_color: ["Color of the line"],
      value_font_size: ["Font size of the values", "For example 0.85em or 12px."],
      day_font_size: ["Font size of the days", "For example 1em or 14px."],
      day_column_width: ["Width of the day column", "For example 5em. Empty: automatic."],
      show_tooltips: ["Show details on hover"],
      animation_duration: ["Duration of the animation", "For example 1s. 0s turns it off."]
    },
    choices: {
      display_mode: { weekday: "Weekday", date: "Date", date_weekday: "Date and weekday", relative: "Today, tomorrow, +2d" },
      weekday_format: { short: "Short (Mon)", long: "Long (Monday)", narrow: "One letter (M)" },
      date_format: { short: "12 Jun", numeric: "12/6" },
      scale_mode: { fixed: "Fixed maximum", auto: "Highest value shown", daily: "Each day on its own (full bar)" },
      bar_style: { gradient: "Gradient", solid: "One color per level", tiered: "All levels within the bar", plain: "One color", levels: "By color level" },
      bar_type: { smooth: "Smooth", segmented: "Blocks", digital: "Fine lines" },
      bar_shape: { rounded: "Rounded", sharp: "Square" },
      actual_indicator: { bar: "Separate row", marker: "Line in today's bar" },
      remaining_indicator: { bar: "Separate row", marker: "Dot in today's bar" }
    }
  },
  de: {
    daily: "Mit Tageswerten",
    hourly: "Mit Stundenwerten",
    kept: "Du siehst nur Einstellungen, die in dieser Ansicht wirken. Alle anderen bleiben gespeichert.",
    add_threshold: "Stufe hinzuf\xFCgen",
    remove_threshold: "Stufe entfernen",
    sections: { sensors: "Sensoren", labels: "Beschriftung", scale: "Skala", look: "Aussehen", today: "Ertrag und Rest", advanced: "Erweitert" },
    layouts: {
      bars: ["Balken", "Eine Zeile pro Tag. Die klassische Ansicht."],
      columns: ["S\xE4ulen", "Die Tage nebeneinander."],
      ring: ["Tagesring", "Fortschritt von heute, dazu kleine Ringe f\xFCr die Folgetage."],
      range: ["Spannweite", "Vorsichtiger bis optimistischer Wert pro Tag. Braucht Attribute wie estimate10 und estimate90 von Solcast."],
      suns: ["Sonnen", "Je gr\xF6\xDFer die Sonne, desto h\xF6her der Ertrag. Sehr kompakt."],
      clock: ["Sonnenuhr", "Heute als 24-Stunden-Zifferblatt mit den besten Stunden. Braucht Stundenwerte."],
      curve: ["Tageskurve", "Prognose und tats\xE4chlicher Ertrag im Tagesverlauf. Braucht Stundenwerte."],
      heatmap: ["Heatmap", "Tage als Zeilen, Stunden als Spalten. Gut zum Planen. Braucht Stundenwerte."],
      ridge: ["Bergkette", "Der Verlauf jedes Tages als Berg. Braucht Stundenwerte."]
    },
    hourly_source: "Bei Solcast und Open-Meteo stehen die Stundenwerte direkt im Sensor. Bei anderen Sensoren fragt die Karte deren Integration.",
    options: {
      entity_today: ["Prognose heute"],
      entity_tomorrow: ["Prognose morgen"],
      entity_day: ["Prognose Tag {n}"],
      entity_actual_today: ["Ertrag heute", "Energiez\xE4hler, der jeden Tag bei 0 beginnt."],
      entity_remaining: ["Restprognose heute"],
      title: ["Kartentitel"],
      display_mode: ["Tagesbeschriftung"],
      weekday_format: ["Wochentag"],
      date_format: ["Datum"],
      relative_plus_one: ["\u201E+1d\u201C statt \u201EMorgen\u201C anzeigen"],
      scale_mode: ["Obergrenze der Skala"],
      max_value: ["Maximum", "In der Einheit der Sensoren. W\xE4chst bei h\xF6heren Werten mit."],
      bar_style: ["Farbgebung"],
      bar_color_start: ["Verlauf von"],
      bar_color_end: ["Verlauf bis"],
      gradient_fixed: ["Verlauf folgt der Skala", "Niedrige Werte zeigen dann nur die erste Farbe."],
      forecast_color: ["Farbe der Prognose"],
      color_thresholds: ["Farbstufen", "Ab diesem Wert gilt die Farbe."],
      threshold_value: ["Ab"],
      threshold_color: ["Farbe"],
      bar_type: ["F\xFCllung"],
      bar_shape: ["Ecken"],
      best_hours: ["Beste Stunden markieren", "0 schaltet die Markierung aus."],
      range_low_attribute: ["Attribut f\xFCr den vorsichtigen Wert"],
      range_high_attribute: ["Attribut f\xFCr den optimistischen Wert"],
      actual_indicator: ["Ertrag anzeigen als"],
      actual_label: ["Beschriftung f\xFCr den Ertrag"],
      actual_color: ["Farbe f\xFCr den Ertrag"],
      remaining_indicator: ["Rest anzeigen als"],
      remaining_label: ["Beschriftung f\xFCr den Rest"],
      remaining_inverted: ["Marker z\xE4hlt r\xFCckw\xE4rts"],
      marker_color: ["Farbe des Markers"],
      remaining_threshold: ["Warnen ab diesem Wert abw\xE4rts", "Leer: keine Warnung."],
      remaining_blink: ["Bei Warnung blinken"],
      remaining_color_start: ["Restbalken von"],
      remaining_color_end: ["Restbalken bis"],
      remaining_low_color_start: ["Warnfarbe"],
      remaining_low_color_end: ["Warnfarbe bis"],
      value_attribute: ["Wert aus einem Attribut lesen", "Zum Beispiel ein Solcast-Standort. Leer: Zustand des Sensors."],
      forecast_attribute: ["Zus\xE4tzlichen Wert markieren", "Attribut, das als Linie erscheint, z. B. estimate10."],
      show_attribute_value: ["Auch als Zahl anzeigen"],
      attribute_color: ["Farbe der Linie"],
      value_font_size: ["Schriftgr\xF6\xDFe der Werte", "Zum Beispiel 0.85em oder 12px."],
      day_font_size: ["Schriftgr\xF6\xDFe der Tage", "Zum Beispiel 1em oder 14px."],
      day_column_width: ["Breite der Tagesspalte", "Zum Beispiel 5em. Leer: automatisch."],
      show_tooltips: ["Details beim \xDCberfahren anzeigen"],
      animation_duration: ["Dauer der Animation", "Zum Beispiel 1s. 0s schaltet sie aus."]
    },
    choices: {
      display_mode: { weekday: "Wochentag", date: "Datum", date_weekday: "Datum und Wochentag", relative: "Heute, Morgen, +2d" },
      weekday_format: { short: "Kurz (Mo)", long: "Lang (Montag)", narrow: "Ein Buchstabe (M)" },
      date_format: { short: "12. Juni", numeric: "12.6." },
      scale_mode: { fixed: "Festes Maximum", auto: "H\xF6chster angezeigter Wert", daily: "Jeder Tag f\xFCr sich (voller Balken)" },
      bar_style: { gradient: "Farbverlauf", solid: "Eine Farbe je nach Stufe", tiered: "Alle Stufen im Balken", plain: "Eine Farbe", levels: "Nach Farbstufe" },
      bar_type: { smooth: "Glatt", segmented: "Bl\xF6cke", digital: "Feine Linien" },
      bar_shape: { rounded: "Abgerundet", sharp: "Eckig" },
      actual_indicator: { bar: "Eigene Zeile", marker: "Linie im heutigen Balken" },
      remaining_indicator: { bar: "Eigene Zeile", marker: "Punkt im heutigen Balken" }
    }
  }
};

// src/editor.js
var ENTITY_KEYS = [...FORECAST_KEYS, "entity_actual_today", "entity_remaining"];
var text = { text: {} };
var toggle = { boolean: {} };
var color = "color";
var choice = (...values) => ({ values });
var is = (...layouts) => (c4) => layouts.includes(c4.layout);
var bars = is("bars");
var barLike = is("bars", "columns");
var scaled = is("bars", "columns", "ring", "range", "suns");
var leveled = is("ring", "range", "suns");
var levels = (c4) => c4.bar_style !== "gradient";
var labeled = (c4) => !LAYOUTS[c4.layout].todayOnly;
var production = (c4) => !["heatmap", "ridge"].includes(c4.layout);
var actual = (c4) => production(c4) && c4.entity_actual_today;
var remaining = (c4) => production(c4) && c4.entity_remaining;
var remainingBar = (c4) => remaining(c4) && bars(c4) && c4.remaining_indicator === "bar";
var remainingMarker = (c4) => remaining(c4) && bars(c4) && c4.remaining_indicator === "marker" && c4.entity_today;
var remainingText = (c4) => remaining(c4) && !(bars(c4) && c4.remaining_indicator === "marker");
var warning = (c4) => remainingText(c4) && typeof c4.remaining_threshold === "number";
var OPTIONS = {
  title: ["labels", text],
  display_mode: ["labels", choice("weekday", "date", "date_weekday", "relative"), labeled],
  weekday_format: ["labels", choice("short", "long", "narrow"), (c4) => labeled(c4) && ["weekday", "date_weekday"].includes(c4.display_mode)],
  date_format: ["labels", choice("short", "numeric"), (c4) => labeled(c4) && ["date", "date_weekday"].includes(c4.display_mode)],
  relative_plus_one: ["labels", toggle, (c4) => labeled(c4) && c4.display_mode === "relative" && c4.entity_tomorrow],
  scale_mode: ["scale", (c4) => choice("fixed", "auto", ...bars(c4) ? ["daily"] : []), scaled],
  max_value: ["scale", { number: { mode: "box", min: 0, step: "any" } }, (c4) => scaled(c4) && (c4.scale_mode === "fixed" || c4.scale_mode === "daily" && remainingBar(c4))],
  bar_style: ["look", (c4) => leveled(c4) ? choice(["gradient", "plain"], ["solid", "levels"]) : choice("gradient", "solid", "tiered"), (c4) => barLike(c4) || leveled(c4)],
  bar_color_start: ["look", color, (c4) => barLike(c4) && !levels(c4)],
  bar_color_end: ["look", color, (c4) => barLike(c4) && !levels(c4)],
  gradient_fixed: ["look", toggle, (c4) => barLike(c4) && c4.bar_style !== "tiered" && (!levels(c4) || remainingBar(c4))],
  forecast_color: ["look", color, (c4) => !barLike(c4) && !(leveled(c4) && levels(c4))],
  color_thresholds: ["look", "levels", (c4) => (barLike(c4) || leveled(c4)) && levels(c4)],
  bar_type: ["look", choice("smooth", "segmented", "digital"), barLike],
  bar_shape: ["look", choice("rounded", "sharp"), is("bars", "columns", "ring")],
  best_hours: ["look", { number: { mode: "box", min: 0, max: 12 } }, is("clock")],
  actual_indicator: ["today", choice("bar", "marker"), (c4) => bars(c4) && actual(c4)],
  actual_label: ["today", text, actual],
  actual_color: ["today", color, (c4) => actual(c4) || c4.layout === "ring" && remaining(c4)],
  remaining_indicator: ["today", choice("bar", "marker"), (c4) => bars(c4) && remaining(c4)],
  remaining_label: ["today", text, remainingText],
  remaining_inverted: ["today", toggle, remainingMarker],
  marker_color: ["today", color, remainingMarker],
  remaining_color_start: ["today", color, remainingBar],
  remaining_color_end: ["today", color, remainingBar],
  remaining_threshold: ["today", { number: { mode: "box", min: 0, step: "any" } }, remainingText],
  remaining_low_color_start: ["today", color, warning],
  remaining_low_color_end: ["today", color, (c4) => remainingBar(c4) && warning(c4)],
  remaining_blink: ["today", toggle, (c4) => remainingBar(c4) && warning(c4)],
  range_low_attribute: ["advanced", "attribute", is("range")],
  range_high_attribute: ["advanced", "attribute", is("range")],
  value_attribute: ["advanced", "attribute", (c4) => c4.layout !== "heatmap" && (c4.layout !== "curve" || actual(c4) || remaining(c4))],
  forecast_attribute: ["advanced", "attribute", barLike],
  show_attribute_value: ["advanced", toggle, (c4) => bars(c4) && c4.forecast_attribute],
  attribute_color: ["advanced", color, (c4) => barLike(c4) && c4.forecast_attribute],
  value_font_size: ["advanced", text, is("bars", "columns", "range", "suns")],
  day_font_size: ["advanced", text, is("bars", "columns", "ring", "range", "suns", "heatmap")],
  day_column_width: ["advanced", text, bars],
  show_tooltips: ["advanced", toggle, bars],
  animation_duration: ["advanced", text, is("bars", "columns", "ring")]
};
var isVisible = (name, config) => !OPTIONS[name][2] || Boolean(OPTIONS[name][2](config));
var context;
function toHex(value) {
  context ?? (context = document.createElement("canvas").getContext("2d"));
  context.fillStyle = "#000000";
  context.fillStyle = value;
  const first = context.fillStyle;
  context.fillStyle = "#ffffff";
  context.fillStyle = value;
  return first === context.fillStyle && /^#[0-9a-f]{6}$/.test(first) ? first : null;
}
var toRgb = (hex) => [1, 3, 5].map((i5) => parseInt(hex.slice(i5, i5 + 2), 16));
var fromRgb = (rgb) => `#${rgb.map((v2) => v2.toString(16).padStart(2, "0")).join("")}`;
var same = (a3, b3) => JSON.stringify(a3 ?? "") === JSON.stringify(b3 ?? "");
var bar = (x2, y3, w2, h3) => w`<rect x="${x2}" y="${y3}" width="${w2}" height="${h3}" rx="2"></rect>`;
var ICONS = {
  bars: [bar(4, 6, 30, 5), bar(4, 14, 16, 5), bar(4, 22, 24, 5)],
  columns: [bar(5, 12, 6, 16), bar(14, 18, 6, 10), bar(23, 5, 6, 23), bar(32, 14, 6, 14)],
  ring: w`<circle cx="20" cy="16" r="10" class="soft"></circle><path class="stroke" d="M20 6A10 10 0 0 1 20 26"></path>`,
  range: [w`<g class="faded">${bar(8, 6, 24, 5)}${bar(4, 14, 14, 5)}${bar(16, 22, 18, 5)}</g>`, w`<circle cx="22" cy="8.5" r="3.5"></circle><circle cx="11" cy="16.5" r="3.5"></circle><circle cx="27" cy="24.5" r="3.5"></circle>`],
  suns: w`<circle cx="9" cy="16" r="5"></circle><circle cx="22" cy="16" r="3"></circle><circle cx="33" cy="16" r="6"></circle>`,
  clock: w`<path class="stroke thin" d="M20 9V3M25 11L29 6M27 16H34M15 11L11 6M13 16H8"></path><circle cx="20" cy="16" r="5"></circle><path class="stroke thin faded" d="M20 23V26M25 21L27 23M15 21L13 23"></path>`,
  curve: w`<path class="faded" d="M4 27C14 27 13 6 20 6S26 27 36 27Z"></path><path class="stroke thin" d="M4 27C14 27 13 6 20 6S26 27 36 27"></path>`,
  heatmap: [0, 1, 2].map((r4) => [0, 1, 2, 3].map((c4) => w`<rect x="${5 + c4 * 8}" y="${5 + r4 * 8}" width="6" height="6" rx="1" opacity="${[[0.3, 0.8, 1, 0.4], [0.2, 0.4, 0.5, 0.2], [0.4, 1, 0.9, 0.3]][r4][c4]}"></rect>`)),
  ridge: w`<path class="faded" d="M4 18C12 18 13 5 20 5S28 18 36 18Z"></path><path d="M4 27C12 27 13 14 20 14S28 27 36 27Z"></path>`
};
var ClockPvForecastCardEditor = class extends i4 {
  setConfig(config) {
    this._config = config;
  }
  get _text() {
    const language = this.hass.locale?.language || "en";
    return EDITOR_TEXT[language] || EDITOR_TEXT[language.split("-")[0]] || EDITOR_TEXT.en;
  }
  _save(changes) {
    const config = { ...this._config, ...changes };
    for (const [key, value] of Object.entries(changes)) if (value === void 0 || value === null || value === "") delete config[key];
    delete config.color_thresholds_manual;
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  // Forms report all their fields. Only what the user changed is saved, so that values
  // shown as defaults, hidden ones and entities written as objects stay as they are.
  _formChanged(ev, shown) {
    ev.stopPropagation();
    const value = ev.detail.value;
    const changes = {};
    for (const key of Object.keys({ ...shown, ...value })) {
      if (!same(value[key], shown[key])) changes[key] = Array.isArray(value[key]) ? fromRgb(value[key]) : value[key];
    }
    if (Object.keys(changes).length) this._save(changes);
  }
  // Input and displayed value for one option.
  _field(name, config) {
    let [, input] = OPTIONS[name];
    if (typeof input === "function") input = input(config);
    let value = config[name];
    let selector = input;
    if (input === color) {
      const hex = toHex(value);
      if (hex) value = toRgb(hex);
      selector = hex ? { color_rgb: {} } : text;
    } else if (input === "attribute") {
      const entity = this._entityId(FORECAST_KEYS.find((key) => this._entityId(key)));
      selector = entity ? { attribute: { entity_id: entity } } : text;
    } else if (input.values) {
      const labels = this._text.choices[name];
      const options = input.values.map((v2) => Array.isArray(v2) ? { value: v2[0], label: labels[v2[1]] } : { value: v2, label: labels[v2] });
      if (name === "bar_style" && !options.some((o5) => o5.value === value)) value = "solid";
      selector = { select: { mode: "dropdown", options } };
    }
    return { schema: { name, selector, ...selector.select ? { required: true } : {} }, value: value ?? void 0 };
  }
  _entityId(key) {
    const value = this._config[key];
    return value && typeof value === "object" ? value.entity : value;
  }
  _form(fields) {
    const data = Object.fromEntries(fields.filter((f3) => f3.value !== void 0).map((f3) => [f3.schema.name, f3.value]));
    const words = (name) => {
      const day = name.match(/^entity_day(\d+)$/);
      return day ? [this._text.options.entity_day[0].replace("{n}", day[1])] : this._text.options[name];
    };
    return b2`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${fields.map((f3) => f3.schema)}
      .computeLabel=${(s4) => words(s4.name)[0]}
      .computeHelper=${(s4) => words(s4.name)[1]}
      @value-changed=${(ev) => this._formChanged(ev, data)}
    ></ha-form>`;
  }
  // Days up to the last configured one, plus one more to fill in.
  _sensorKeys(config) {
    const last = FORECAST_KEYS.map((key) => Boolean(config[key])).lastIndexOf(true);
    const days = LAYOUTS[config.layout].todayOnly ? ["entity_today"] : FORECAST_KEYS.slice(0, Math.max(2, last + 2));
    return [...days, ...production(config) ? ["entity_actual_today", "entity_remaining"] : []];
  }
  _levelsChanged(ev, levels2, index) {
    ev.stopPropagation();
    const { threshold_value, threshold_color } = ev.detail.value;
    const next = levels2.map((l3) => ({ ...l3 }));
    if (typeof threshold_value === "number") next[index].value = threshold_value;
    const shown = toHex(next[index].color);
    const picked = Array.isArray(threshold_color) ? fromRgb(threshold_color) : threshold_color;
    if (picked && picked !== shown) next[index].color = picked;
    if (!same(next, levels2)) this._save({ color_thresholds: next });
  }
  _renderLevels(levels2) {
    const t3 = this._text;
    const names = (s4) => t3.options[s4.name]?.[0];
    return b2`
      <div class="levels">
        <div class="caption">${t3.options.color_thresholds[0]}<small>${t3.options.color_thresholds[1]}</small></div>
        ${levels2.map((level, i5) => {
      const hex = toHex(level.color);
      return b2`
            <div class="level">
              <ha-form .hass=${this.hass}
                .data=${{ threshold_value: Number(level.value), threshold_color: hex ? toRgb(hex) : level.color }}
                .schema=${[{ type: "grid", name: "", column_min_width: "90px", schema: [
        { name: "threshold_value", selector: { number: { mode: "box", step: "any" } } },
        { name: "threshold_color", selector: hex ? { color_rgb: {} } : text }
      ] }]}
                .computeLabel=${names}
                @value-changed=${(ev) => this._levelsChanged(ev, levels2, i5)}></ha-form>
              <button type="button" class="plain" ?disabled=${levels2.length < 2} title=${t3.remove_threshold} aria-label=${t3.remove_threshold}
                @click=${() => this._save({ color_thresholds: levels2.filter((_2, j) => j !== i5) })}>✕</button>
            </div>`;
    })}
        <button type="button" class="add" @click=${() => {
      const last = levels2[levels2.length - 1];
      this._save({ color_thresholds: [...levels2, { value: (Number(last?.value) || 0) + 10, color: last?.color || "#2ecc71" }] });
    }}>+ ${t3.add_threshold}</button>
      </div>`;
  }
  _renderSection(id, config) {
    let content;
    if (id === "sensors") {
      content = this._form(this._sensorKeys(config).map((name) => ({ schema: { name, selector: { entity: {} } }, value: this._entityId(name) || void 0 })));
    } else {
      const names = Object.keys(OPTIONS).filter((name) => OPTIONS[name][0] === id && isVisible(name, config));
      if (!names.length) return "";
      const fields = names.filter((name) => name !== "color_thresholds").map((name) => this._field(name, config));
      content = b2`
        ${fields.length ? this._form(fields) : ""}
        ${names.includes("color_thresholds") ? this._renderLevels(config.color_thresholds || []) : ""}`;
    }
    return b2`<details ?open=${id === "sensors"} id="section-${id}"><summary>${this._text.sections[id]}</summary><div class="content">${content}</div></details>`;
  }
  render() {
    if (!this.hass || !this._config) return b2``;
    const config = effectiveConfig(this._config);
    const t3 = this._text;
    const tiles = (hourly) => Object.keys(LAYOUTS).filter((id) => Boolean(LAYOUTS[id].hourly) === hourly).map((id) => b2`
      <button type="button" class="tile" aria-pressed=${config.layout === id} @click=${() => this._save({ layout: id })}>
        <svg viewBox="0 0 40 32" aria-hidden="true">${ICONS[id]}</svg>${t3.layouts[id][0]}
      </button>`);
    return b2`
      <div class="group">${t3.daily}</div>
      <div class="tiles">${tiles(false)}</div>
      <div class="group">${t3.hourly}</div>
      <div class="tiles">${tiles(true)}</div>
      <p><b>${t3.layouts[config.layout][0]}:</b> ${t3.layouts[config.layout][1]} ${LAYOUTS[config.layout].hourly ? t3.hourly_source : ""}</p>
      <p class="hint">${t3.kept}</p>
      ${["sensors", "labels", "scale", "look", "today", "advanced"].map((id) => this._renderSection(id, config))}`;
  }
};
__publicField(ClockPvForecastCardEditor, "properties", { hass: {}, _config: { state: true } });
__publicField(ClockPvForecastCardEditor, "styles", i`
    :host { display: block; color: var(--primary-text-color); }
    .group { font-size: 0.9em; color: var(--secondary-text-color); margin: 4px 0; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 8px; margin-bottom: 12px; }
    button { font: inherit; color: inherit; cursor: pointer; }
    button:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 2px; min-width: 0; font-size: 0.85em; background: none; border: 1px solid var(--divider-color); border-radius: 10px; }
    .tile[aria-pressed="true"] { border-color: var(--primary-color); box-shadow: inset 0 0 0 1px var(--primary-color); font-weight: bold; }
    .tile svg { width: 40px; height: 32px; fill: var(--secondary-text-color); }
    .tile[aria-pressed="true"] svg { fill: var(--primary-color); --icon: var(--primary-color); }
    .tile .stroke, .tile .soft { fill: none; stroke: var(--icon, var(--secondary-text-color)); stroke-width: 5; }
    .tile .thin { stroke-width: 2.5; stroke-linecap: round; }
    .tile .soft, .tile .faded { opacity: 0.35; }
    p { margin: 0 0 8px; line-height: 1.4; }
    .hint, small { font-size: 0.85em; color: var(--secondary-text-color); }
    details { border: 1px solid var(--divider-color); border-radius: 10px; margin-top: 10px; }
    summary { padding: 12px 14px; font-weight: bold; cursor: pointer; border-radius: 10px; }
    .content { padding: 4px 14px 14px; }
    .levels { margin-top: 16px; }
    .caption small { display: block; margin: 2px 0 8px; }
    .level { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .level ha-form { flex: 1; min-width: 0; }
    .plain { border: 0; background: none; padding: 10px; border-radius: 50%; }
    .plain:disabled { opacity: 0.3; cursor: default; }
    .add { background: none; border: 1px solid var(--divider-color); border-radius: 18px; padding: 8px 16px; color: var(--primary-color); }
  `);

// src/hourly.js
var localDay = (offset) => {
  const d3 = /* @__PURE__ */ new Date();
  d3.setDate(d3.getDate() + offset);
  return d3.toDateString();
};
function byHour(pairs, offset) {
  const day = localDay(offset);
  const hours = Array(24).fill(0);
  let found = false;
  for (const [start, energy] of pairs) {
    const date = new Date(start);
    if (date.toDateString() !== day || !Number.isFinite(energy)) continue;
    hours[date.getHours()] += energy;
    found = true;
  }
  return found ? hours : null;
}
function hourlyFromAttributes(stateObj, offset) {
  const a3 = stateObj?.attributes;
  if (!a3) return null;
  const list = [[a3.detailedHourly, 1], [a3.detailedForecast, 0.5]].find(([l3]) => Array.isArray(l3) && l3.length);
  if (list) {
    const [entries, duration] = list;
    const read = (field) => byHour(entries.map((e4) => [e4.period_start, parseFloat(e4[field]) * duration]), offset);
    const value = read("pv_estimate");
    return value && { value, low: read("pv_estimate10"), high: read("pv_estimate90") };
  }
  if (a3.wh_period && typeof a3.wh_period === "object") {
    const value = byHour(Object.entries(a3.wh_period).map(([start, wh]) => [start, parseFloat(wh) / 1e3]), offset);
    return value && { value, low: null, high: null };
  }
  return null;
}
async function fetchHourly(hass, entityId) {
  const { config_entry_id: entry, platform } = await hass.callWS({ type: "config/entity_registry/get", entity_id: entityId });
  if (!entry) return null;
  if (platform === "forecast_solar") {
    try {
      const result = await hass.callWS({
        type: "call_service",
        domain: "forecast_solar",
        service: "get_forecast",
        service_data: { config_entry: entry, resolution: "hourly" },
        return_response: true
      });
      if (result.response?.wh_period) return { wh_period: result.response.wh_period };
    } catch {
    }
  }
  const all = await hass.callWS({ type: "energy/solar_forecast" });
  return all[entry]?.wh_hours ? { wh_period: all[entry].wh_hours } : null;
}
async function fetchActualByHour(hass, entityId) {
  const start = /* @__PURE__ */ new Date();
  start.setHours(0, 0, 0, 0);
  const history = await hass.callWS({
    type: "history/history_during_period",
    start_time: start.toISOString(),
    entity_ids: [entityId],
    minimal_response: true,
    no_attributes: true,
    significant_changes_only: false
  });
  const hours = Array(24).fill(0);
  let last = null;
  for (const { s: s4, lu } of history[entityId] || []) {
    const value = parseFloat(s4);
    if (!Number.isFinite(value)) continue;
    const time = new Date(lu * 1e3);
    if (last !== null && time >= start) hours[time.getHours()] += value >= last ? value - last : value;
    last = value;
  }
  return last === null ? null : hours;
}

// src/layouts.js
var num = (v2) => Math.round(v2 * 100) / 100;
var polar = (cx, cy, r4, angle) => [num(cx + r4 * Math.sin(angle)), num(cy - r4 * Math.cos(angle))];
var notice = (card, key) => b2`<div class="notice">${card._localize(key)}</div>`;
var facts = (card) => b2`<div class="facts">${card._renderFacts()}</div>`;
function sunnyHours(card, forecast) {
  const days = forecast.map((item) => ({ ...item, label: card._getDayLabel(item.offset), hours: card._hourly(item) }));
  const lit = days.flatMap((d3) => d3.hours ? d3.hours.value.flatMap((v2, h3) => v2 > 5e-3 ? [h3] : []) : []);
  return { days, known: days.some((d3) => d3.hours), from: Math.min(7, ...lit), to: Math.max(17, ...lit) + 1 };
}
var ticks = (from, to) => Array.from({ length: 25 }, (_2, h3) => h3).filter((h3) => h3 % 3 === 0 && h3 >= from && h3 <= to);
var hourTitle = (card, h3, v2, label = "") => `${label ? `${label}, ` : ""}${h3}\u2013${h3 + 1}: ${card._formatNumberOnly(v2)} kWh`;
function renderRange(card, forecast, maxValue) {
  const c4 = card.config;
  const unit = card._scaleUnit();
  let anyRange = false;
  const rows = forecast.map((item) => {
    const day = card._dayData(item, maxValue);
    const low = card._scaledAttribute(item.entity, c4.range_low_attribute);
    const high = card._scaledAttribute(item.entity, c4.range_high_attribute);
    const range = day.ok && high >= low;
    anyRange || (anyRange = range);
    const at = (v2) => num(card._barWidth(v2, maxValue));
    const actual2 = item.offset === 0 ? card._scaledValue("entity_actual_today") : NaN;
    const color2 = card._dayColor(day.value);
    const title = card._dayTitle(day) + (range ? ` (${card._formatNumberOnly(low)}\u2013${card._formatNumberOnly(high)})` : "");
    return b2`
      <div class="day ${item.offset === 0 ? "" : "later"}">${day.label}</div>
      <div class="range-track" title="${title}">
        ${range ? b2`<div class="range-band" style="left: ${at(low)}%; width: ${num(at(high) - at(low))}%; background: ${color2}"></div>` : ""}
        ${isNaN(actual2) ? "" : b2`<div class="range-actual" style="left: ${at(actual2)}%; background: ${c4.actual_color}"></div>`}
        ${day.ok ? b2`<div class="range-dot" style="left: ${at(day.value)}%; background: ${color2}"></div>` : ""}
      </div>
      <div class="value">${day.ok ? `${card._formatNumberOnly(day.value)} ${unit}` : "--"}</div>`;
  });
  return b2`<div class="range">${rows}</div>${anyRange ? "" : notice(card, "no_range")}${facts(card)}`;
}
function renderSuns(card, forecast, maxValue) {
  const digits = forecast.length > 7 ? 0 : 1;
  return b2`
    <div class="suns" role="list" aria-label="${card._localize("forecast")}">
      ${forecast.map((item) => {
    const day = card._dayData(item, maxValue);
    const r4 = Math.sqrt(day.percent / 100) * 36;
    const color2 = card._dayColor(day.value);
    const rays = Array.from({ length: 12 }, (_2, i5) => {
      const [x1, y1] = polar(50, 50, r4 + 4, i5 * Math.PI / 6);
      const [x2, y22] = polar(50, 50, r4 + 4 + r4 * 0.25, i5 * Math.PI / 6);
      return w`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y22}" stroke="${color2}" stroke-width="3" stroke-linecap="round"></line>`;
    });
    return b2`
          <div class="sun ${item.offset === 0 ? "today" : ""}" role="listitem" title="${card._dayTitle(day)}">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              ${r4 > 0 ? w`${rays}<circle cx="50" cy="50" r="${num(r4)}" fill="${color2}"></circle>` : w`<circle cx="50" cy="50" r="6" class="empty"></circle>`}
            </svg>
            <b>${day.ok ? card._formatNumberOnly(day.value, digits) : "--"}</b>
            <span>${day.label}</span>
          </div>`;
  })}
    </div>
    <div class="facts">${card._renderFacts()}<span class="unit">${card._scaleUnit()}</span></div>`;
}
function renderClock(card, forecast) {
  const today = forecast[0];
  const hours = today && card._hourly(today)?.value;
  if (!hours) return notice(card, "no_hourly");
  const c4 = card.config;
  const now = /* @__PURE__ */ new Date();
  const angle = (h3) => (h3 - 12) / 12 * Math.PI;
  const max = Math.max(...hours) || 1;
  const count = Math.max(0, Math.min(12, Math.round(Number(c4.best_hours) || 0)));
  let best = -1;
  if (count && Math.max(...hours) > 0) {
    const sum = (h3) => hours.slice(h3, h3 + count).reduce((a3, b3) => a3 + b3, 0);
    best = 0;
    for (let h3 = 1; h3 + count <= 24; h3++) if (sum(h3) > sum(best)) best = h3;
  }
  const actual2 = card._scaledValue("entity_actual_today");
  const value = card._dayData(today, 1).value;
  const unit = card._scaleUnit();
  const hand = angle(now.getHours() + now.getMinutes() / 60);
  const [hx1, hy1] = polar(200, 200, 66, hand);
  const [hx2, hy2] = polar(200, 200, 162, hand);
  const arc = (from, to) => {
    const [x1, y1] = polar(200, 200, 170, from);
    const [x2, y22] = polar(200, 200, 170, to);
    return `M${x1} ${y1}A170 170 0 ${to - from > Math.PI ? 1 : 0} 1 ${x2} ${y22}`;
  };
  return b2`
    <svg class="clock" viewBox="0 0 400 400" role="img" aria-label="${card._localize("forecast")}">
      <circle cx="200" cy="200" r="72" class="line"></circle>
      <circle cx="200" cy="200" r="160" class="line"></circle>
      ${hours.map((v2, h3) => {
    const [x1, y1] = polar(200, 200, 80, angle(h3 + 0.5));
    const [x2, y22] = polar(200, 200, 80 + 72 * v2 / max, angle(h3 + 0.5));
    return v2 > 5e-3 ? w`<line class="ray" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y22}" stroke="${c4.forecast_color}" opacity="${h3 < now.getHours() ? 0.35 : 1}"><title>${hourTitle(card, h3, v2)}</title></line>` : w`<circle cx="${x1}" cy="${y1}" r="2" class="night"></circle>`;
  })}
      ${best >= 0 ? w`<path class="best" d="${arc(angle(best), angle(best + count))}" ></path>` : ""}
      ${[0, 3, 6, 9, 12, 15, 18, 21].map((h3) => {
    const [x2, y3] = polar(200, 200, 187, angle(h3));
    return w`<text x="${x2}" y="${y3 + 5}" text-anchor="middle">${h3}</text>`;
  })}
      <line class="hand-gap" x1="${hx1}" y1="${hy1}" x2="${hx2}" y2="${hy2}"></line>
      <line class="hand" x1="${hx1}" y1="${hy1}" x2="${hx2}" y2="${hy2}"></line>
      <text class="big" x="200" y="204" text-anchor="middle">${isNaN(actual2) ? isNaN(value) ? "--" : card._formatNumberOnly(value) : card._formatNumberOnly(actual2)}</text>
      <text x="200" y="226" text-anchor="middle">${isNaN(actual2) ? `${unit} ${card._localize("expected")}` : `${card._localize("of")} ${isNaN(value) ? "--" : card._formatNumberOnly(value)} ${unit}`}</text>
    </svg>
    <div class="facts">
      ${best >= 0 ? b2`<span class="fact"><i style="background: var(--primary-color, #03a9f4)"></i>${card._localize("best").replace("{n}", count)} <b>${best}–${best + count}</b></span>` : ""}
      ${card._renderFacts()}
    </div>`;
}
function renderCurve(card, forecast) {
  const today = forecast[0];
  const hours = today && card._hourly(today);
  if (!hours) return notice(card, "no_hourly");
  const c4 = card.config;
  const { from, to } = sunnyHours(card, forecast);
  const now = /* @__PURE__ */ new Date();
  const nowHour = now.getHours() + now.getMinutes() / 60;
  const actual2 = card._actualByHour();
  const top = Math.max(...hours.value, ...hours.high || [], ...(actual2 || []).slice(0, now.getHours()), 0.1);
  const step = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find((s4) => top / s4 <= 4) || Math.ceil(top / 4);
  const max = Math.ceil(top / step - 1e-9) * step;
  const x2 = (h3) => num(34 + (h3 - from) / (to - from) * 358);
  const y3 = (v2) => num(168 - v2 / max * 146);
  const points = (values, last = to) => values.flatMap((v2, h3) => h3 >= from && h3 < last ? [`${x2(h3 + 0.5)} ${y3(v2)}`] : []);
  const line = points(hours.value);
  const done = actual2 ? points(actual2, Math.min(now.getHours(), to)) : [];
  const levels2 = Array.from({ length: Math.round(max / step) + 1 }, (_2, i5) => i5 * step);
  return b2`
    <svg class="chart" viewBox="0 0 400 190" role="img" aria-label="${card._localize("forecast")}">
      ${levels2.map((v2) => w`<line class="line" x1="34" x2="392" y1="${y3(v2)}" y2="${y3(v2)}"></line><text x="28" y="${y3(v2) + 4}" text-anchor="end">${card._formatNumberOnly(v2, step < 1 ? 1 : 0)}</text>`)}
      <text x="0" y="10">kWh</text>
      ${hours.low && hours.high ? w`<path d="M${[...points(hours.high), ...points(hours.low).reverse()].join("L")}Z" fill="${c4.forecast_color}" opacity="0.25"></path>` : w`<path d="M${x2(from + 0.5)} ${y3(0)}L${line.join("L")}L${x2(to - 0.5)} ${y3(0)}Z" fill="${c4.forecast_color}" opacity="0.25"></path>`}
      <path class="course" d="M${line.join("L")}" stroke="${c4.forecast_color}"></path>
      ${done.length > 1 ? w`<path class="course actual" d="M${done.join("L")}" stroke="${c4.actual_color}"></path>` : ""}
      ${nowHour >= from && nowHour <= to ? w`<line class="now" x1="${x2(nowHour)}" x2="${x2(nowHour)}" y1="14" y2="168"></line>
        <text class="strong" x="${x2(nowHour) + (nowHour > (from + to) / 2 ? -6 : 6)}" y="20" text-anchor="${nowHour > (from + to) / 2 ? "end" : "start"}">${card._localize("now")}</text>` : ""}
      ${ticks(from, to).map((h3) => w`<text x="${x2(h3)}" y="186" text-anchor="middle">${h3}</text>`)}
      ${hours.value.map((v2, h3) => h3 >= from && h3 < to ? w`<rect x="${x2(h3)}" y="14" width="${num(358 / (to - from))}" height="154" fill="transparent"><title>${hourTitle(card, h3, v2, card._localize("forecast"))}${actual2 && h3 < now.getHours() ? `, ${c4.actual_label || card._localize("actual")}: ${card._formatNumberOnly(actual2[h3])} kWh` : ""}</title></rect>` : "")}
    </svg>
    ${facts(card)}`;
}
function renderHeatmap(card, forecast) {
  const { days, known, from, to } = sunnyHours(card, forecast);
  if (!known) return notice(card, "no_hourly");
  const max = Math.max(...days.flatMap((d3) => d3.hours?.value || [0])) || 1;
  const span = Array.from({ length: to - from }, (_2, i5) => from + i5);
  return b2`
    <div class="heatmap">
      ${days.map((day) => b2`
        <div class="day ${day.offset === 0 ? "" : "later"}">${day.label}</div>
        <div class="cells ${day.hours ? "" : "missing"}">
          ${span.map((h3) => {
    const v2 = day.hours?.value[h3] || 0;
    return b2`<div class="cell" title="${day.hours ? hourTitle(card, h3, v2, day.label) : `${day.label}: ${card._localize("unavailable")}`}"><div style="background: ${card.config.forecast_color}; opacity: ${num(v2 / max)}"></div></div>`;
  })}
        </div>`)}
      <div></div>
      <div class="cells hours">${span.map((h3) => b2`<span>${h3 % 3 === 0 ? h3 : ""}</span>`)}</div>
    </div>`;
}
function renderRidge(card, forecast) {
  const { days, known, from, to } = sunnyHours(card, forecast);
  if (!known) return notice(card, "no_hourly");
  const max = Math.max(...days.flatMap((d3) => d3.hours?.value || [0])) || 1;
  const unit = card._scaleUnit();
  const gap = 25;
  const base = (i5) => 66 + i5 * gap;
  const x2 = (h3) => num(88 + (h3 - from) / (to - from) * 228);
  const mountain = (hours, y3) => {
    let [px, py] = [x2(from), y3];
    let path = `M${px} ${py}`;
    for (let h3 = from; h3 < to; h3++) {
      const [nx, ny] = [x2(h3 + 0.5), num(y3 - hours[h3] / max * 58)];
      const mid = num((px + nx) / 2);
      path += `C${mid} ${py} ${mid} ${ny} ${nx} ${ny}`;
      [px, py] = [nx, ny];
    }
    return `${path}L${x2(to)} ${y3}Z`;
  };
  const height = base(days.length - 1);
  return b2`
    <svg class="chart" viewBox="0 0 400 ${height + 22}" role="img" aria-label="${card._localize("forecast")}">
      ${days.map((day, i5) => {
    const data = card._dayData(day, 1);
    const path = day.hours && mountain(day.hours.value, base(i5));
    const strength = num(0.4 + 0.6 * (days.length > 1 ? i5 / (days.length - 1) : 1));
    return w`
          ${path ? w`<path class="mountain-back" d="${path}"></path><path d="${path}" fill="${card.config.forecast_color}" opacity="${strength}"><title>${card._dayTitle(data)}</title></path>` : ""}
          <text class="${day.offset === 0 ? "strong" : ""}" x="0" y="${base(i5)}">${day.label}</text>
          <text class="strong" x="400" y="${base(i5)}" text-anchor="end">${data.ok ? `${card._formatNumberOnly(data.value)} ${unit}` : "--"}</text>`;
  })}
      ${ticks(from, to).map((h3) => w`<text x="${x2(h3)}" y="${height + 18}" text-anchor="middle">${h3}</text>`)}
    </svg>`;
}
var layoutStyles = i`
  .layout-range, .layout-suns, .layout-clock, .layout-curve, .layout-heatmap, .layout-ridge { padding: 1em; color: var(--primary-text-color); }
  .notice { font-size: 0.85em; color: var(--secondary-text-color); padding: 0.4em 0; }
  .day.later { font-weight: normal; color: var(--secondary-text-color); }
  .range, .heatmap { display: grid; align-items: center; column-gap: 0.8em; row-gap: 0.55em; }
  .range { grid-template-columns: fit-content(40%) 1fr auto; }
  .range-track { position: relative; height: 14px; }
  .range-track::before { content: ''; position: absolute; left: 0; right: 0; top: 6px; height: 2px; background: var(--divider-color, #eee); }
  .range-band { position: absolute; top: 0; height: 14px; min-width: 14px; border-radius: 7px; opacity: 0.35; }
  .range-dot { position: absolute; top: -1px; width: 12px; height: 12px; border: 2px solid var(--card-background-color, white); border-radius: 50%; transform: translateX(-50%); }
  .range-actual { position: absolute; top: -3px; width: 3px; height: 20px; border-radius: 2px; transform: translateX(-50%); }
  .facts:empty { display: none; }
  .suns { display: grid; grid-template-columns: repeat(auto-fit, minmax(40px, 1fr)); gap: 0.6em 0.2em; }
  .sun { display: flex; flex-direction: column; align-items: center; min-width: 0; text-align: center; }
  .sun svg { width: 100%; max-width: 64px; }
  .sun .empty { fill: var(--divider-color, #eee); }
  .sun b { font-size: var(--pv-value-font-size, 0.95em); }
  .sun span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; font-size: var(--pv-day-font-size, 0.8em); color: var(--secondary-text-color); }
  .sun.today span { font-weight: bold; color: var(--primary-text-color); }
  .clock, .chart { display: block; width: 100%; margin: 0 auto; overflow: visible; }
  .clock { max-width: 360px; }
  .chart { max-width: 640px; }
  .clock text, .chart text { fill: var(--secondary-text-color); font-size: 13px; }
  .clock text.big { fill: var(--primary-text-color); font-size: 36px; font-weight: bold; }
  .chart text.strong { fill: var(--primary-text-color); font-weight: bold; }
  .line { fill: none; stroke: var(--divider-color, #eee); }
  .ray { stroke-width: 13; stroke-linecap: round; }
  .night { fill: var(--secondary-text-color); opacity: 0.6; }
  .best { fill: none; stroke: var(--primary-color, #03a9f4); stroke-width: 6; stroke-linecap: round; }
  .hand-gap { stroke: var(--card-background-color, white); stroke-width: 6; }
  .hand { stroke: var(--primary-text-color); stroke-width: 2.5; stroke-linecap: round; }
  .course { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
  .course.actual { stroke-width: 3; }
  .now { stroke: var(--primary-text-color); stroke-dasharray: 3 4; }
  .heatmap { grid-template-columns: fit-content(35%) 1fr; row-gap: 3px; }
  .cells { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 3px; }
  .cell { height: 22px; border-radius: 4px; overflow: hidden; background: var(--divider-color, #eee); }
  .cell div { height: 100%; }
  .cells.missing { opacity: 0.4; }
  .cells.hours { font-size: 0.8em; color: var(--secondary-text-color); text-align: center; }
  .cells.hours span { overflow: visible; white-space: nowrap; }
  .mountain-back { fill: var(--card-background-color, white); stroke: var(--card-background-color, white); stroke-width: 3; }
`;

// src/clock_pv_forecast_card.js
var CARD_VERSION = "3.0.0";
console.info(`\u{1F4E6} clock-pv-forecast-card v${CARD_VERSION} loaded`);
var ENERGY_UNITS = { Wh: 1e-3, kWh: 1, MWh: 1e3 };
var NUMBER_LOCALES = { comma_decimal: ["en-US", "en"], decimal_comma: ["de", "es", "it"], space_comma: ["fr", "sv", "cs"], quote_decimal: ["de-CH"] };
var translations = {
  en: { best: "Best {n} h", no_hourly: "No hourly values available for these sensors", no_range: "The sensors have no attribute for the range", expected: "expected", now: "Now", of: "of", forecast: "Forecast", remaining: "Remaining", last_updated: "Last updated", today: "Today", tomorrow: "Tomorrow", error_config: "Configuration Error", error_entity: "At least one forecast entity must be defined", unavailable: "Unavailable", unknown: "Unknown", actual: "Actual", config_required: "Configuration is required" },
  de: { best: "Beste {n} Std.", no_hourly: "F\xFCr diese Sensoren gibt es keine Stundenwerte", no_range: "Den Sensoren fehlt das Attribut f\xFCr die Spannweite", expected: "erwartet", now: "Jetzt", of: "von", forecast: "Prognose", remaining: "Rest", last_updated: "Zuletzt aktualisiert", today: "Heute", tomorrow: "Morgen", error_config: "Konfigurationsfehler", error_entity: "Mindestens eine Prognose-Entit\xE4t muss definiert sein", unavailable: "Nicht verf\xFCgbar", unknown: "Unbekannt", actual: "Ist", config_required: "Konfiguration erforderlich" },
  fr: { best: "Meilleures {n} h", no_hourly: "Aucune valeur horaire pour ces capteurs", no_range: "Les capteurs n'ont pas d'attribut pour la plage", expected: "attendus", now: "Maintenant", of: "sur", forecast: "Pr\xE9visions", remaining: "Restant", last_updated: "Derni\xE8re mise \xE0 jour", today: "Aujourd'hui", tomorrow: "Demain", error_config: "Erreur de configuration", error_entity: "Au moins une entit\xE9 de pr\xE9vision doit \xEAtre d\xE9finie", unavailable: "Indisponible", unknown: "Inconnu", actual: "R\xE9el", config_required: "Configuration requise" },
  es: { best: "Mejores {n} h", no_hourly: "No hay valores por hora para estos sensores", no_range: "Los sensores no tienen atributo para el rango", expected: "previstos", now: "Ahora", of: "de", forecast: "Pron\xF3stico", remaining: "Restante", last_updated: "\xDAltima actualizaci\xF3n", today: "Hoy", tomorrow: "Ma\xF1ana", error_config: "Error de configuraci\xF3n", error_entity: "Debe definirse al menos una entidad de pron\xF3stico", unavailable: "No disponible", unknown: "Desconocido", actual: "Real", config_required: "Se requiere configuraci\xF3n" },
  it: { best: "Migliori {n} h", no_hourly: "Nessun valore orario per questi sensori", no_range: "I sensori non hanno l'attributo per l'intervallo", expected: "previsti", now: "Ora", of: "di", forecast: "Previsione", remaining: "Rimanente", last_updated: "Ultimo aggiornamento", today: "Oggi", tomorrow: "Domani", error_config: "Errore di configurazione", error_entity: "Deve essere definita almeno un'entit\xE0 di previsione", unavailable: "Non disponibile", unknown: "Sconosciuto", actual: "Effettivo", config_required: "Configurazione richiesta" },
  nl: { best: "Beste {n} uur", no_hourly: "Geen uurwaarden voor deze sensoren", no_range: "De sensoren hebben geen attribuut voor de bandbreedte", expected: "verwacht", now: "Nu", of: "van", forecast: "Verwachting", remaining: "Resterend", last_updated: "Laatst bijgewerkt", today: "Vandaag", tomorrow: "Morgen", error_config: "Configuratiefout", error_entity: "Ten minste \xE9\xE9n prognose-entiteit moet worden gedefinieerd", unavailable: "Niet beschikbaar", unknown: "Onbekend", actual: "Werkelijk", config_required: "Configuratie vereist" }
};
var ClockPvForecastCard = class extends i4 {
  static getConfigElement() {
    return document.createElement("clock-pv-forecast-card-editor");
  }
  static getStubConfig() {
    return {
      entity_today: "sensor.energy_production_today",
      entity_tomorrow: "sensor.energy_production_tomorrow",
      scale_mode: "auto",
      display_mode: "weekday",
      bar_style: "gradient",
      bar_type: "smooth"
    };
  }
  // Masonry view: 1 unit = 50px. Each row is roughly 22px high plus padding/header.
  getCardSize() {
    if (!this.config) return 1;
    if (this.config.layout !== "bars") return ({ ring: 5, clock: 7, suns: 3 }[this.config.layout] || 4) + (this.config.title ? 1 : 0);
    let rows = FORECAST_KEYS.filter((k2) => this.config[k2]).length;
    if (this.config.entity_remaining && this.config.remaining_indicator === "bar") rows++;
    if (this.config.entity_actual_today && this.config.actual_indicator === "bar") rows++;
    const header = this.config.title ? 60 : 0;
    return Math.max(1, Math.ceil((rows * 22 + 32 + header) / 50));
  }
  // Sections view (HA 2024.11+): full width by default, height follows the content.
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }
  constructor() {
    super();
    this._weekdayCache = {};
    this._dateCache = {};
    this._cacheDate = (/* @__PURE__ */ new Date()).toDateString();
    this._configError = null;
    this._remote = {};
    this._refresh = 0;
  }
  connectedCallback() {
    super.connectedCallback();
    this._timer = setInterval(() => {
      if (LAYOUTS[this.config?.layout]?.todayOnly) this._refresh++;
    }, 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
  }
  updated() {
    if (!this.hass || !this.config || this._configError || !LAYOUTS[this.config.layout].hourly) return;
    for (const { offset, entity } of this._forecastItems()) {
      if (!hourlyFromAttributes(this.hass.states[entity], offset)) {
        this._load(`hourly ${entity}`, this.hass.states[entity]?.last_updated, 15, () => fetchHourly(this.hass, entity));
      }
    }
    const actual2 = this._entityId("entity_actual_today");
    if (this.config.layout === "curve" && actual2) this._load(`actual ${actual2}`, (/* @__PURE__ */ new Date()).toDateString(), 5, () => fetchActualByHour(this.hass, actual2));
  }
  // Load something once per version and at most every few minutes. A failure counts as "nothing there".
  _load(key, version, minutes, fetch) {
    const known = this._remote[key];
    if (known && known.version === version && Date.now() - known.time < minutes * 6e4) return;
    this._remote[key] = { version, time: Date.now(), data: known?.data };
    fetch().catch(() => null).then((data) => {
      this._remote[key] = { ...this._remote[key], data };
      this._refresh++;
    });
  }
  // Hourly forecast of a day in kWh: { value, low, high }, each an array of 24 numbers, or null.
  _hourly({ entity, offset }) {
    return hourlyFromAttributes(this.hass.states[entity], offset) || hourlyFromAttributes({ attributes: this._remote[`hourly ${entity}`]?.data || {} }, offset);
  }
  _actualByHour() {
    const entity = this._entityId("entity_actual_today");
    const data = entity && this._remote[`actual ${entity}`]?.data;
    const factor = ENERGY_UNITS[entity && this._entityUnit(entity)] || 1;
    return data ? data.map((v2) => v2 * factor) : null;
  }
  // Configured forecast sensors in day order.
  _forecastItems() {
    const items = [];
    FORECAST_KEYS.forEach((key, offset) => {
      const entity = this._entityId(key);
      if (entity) items.push({ offset, entity, attribute: this._valueAttribute(key) });
    });
    return LAYOUTS[this.config.layout].todayOnly ? items.filter((i5) => i5.offset === 0) : items;
  }
  _localize(key) {
    const lang = this.hass?.locale?.language || "en";
    const dict = translations[lang] || translations[lang.split("-")[0]] || translations["en"];
    return dict[key] || translations["en"][key];
  }
  setConfig(config) {
    if (!config) {
      this._configError = "config_missing";
      return;
    }
    this.config = effectiveConfig(config);
    const hasEntity = FORECAST_KEYS.some((key) => this._entityId(key));
    this._configError = hasEntity ? null : "entity_missing";
    if (!this.config.day_column_width) {
      if (this.config.display_mode === "date") this.config.day_column_width = "3.5em";
      else if (this.config.display_mode === "date_weekday") this.config.day_column_width = "6em";
      else if (this.config.display_mode === "relative") this.config.day_column_width = "2.5em";
      else {
        const map = { narrow: "1.5em", short: "2.5em", long: "5em" };
        this.config.day_column_width = map[this.config.weekday_format] || "2.5em";
      }
    }
    this._weekdayCache = {};
    this._dateCache = {};
  }
  // Entity config values may be a plain entity id ("sensor.x") or, in YAML,
  // an object { entity: "sensor.x", attribute: "attr_name" } (issue #40).
  _entityId(key) {
    const v2 = this.config?.[key];
    if (!v2) return null;
    if (typeof v2 === "string") return v2;
    return typeof v2 === "object" && v2.entity ? v2.entity : null;
  }
  _valueAttribute(key) {
    const v2 = this.config?.[key];
    if (v2 && typeof v2 === "object" && v2.attribute) return v2.attribute;
    return this.config?.value_attribute || null;
  }
  // Numeric value of an entity: the configured attribute if present and numeric, otherwise the state.
  _numericValue(stateObj, attribute) {
    if (!stateObj) return NaN;
    if (attribute && stateObj.attributes) {
      const attrVal = parseFloat(stateObj.attributes[attribute]);
      if (!isNaN(attrVal)) return attrVal;
    }
    return parseFloat(stateObj.state);
  }
  _entityUnit(entity) {
    return this.hass.states[entity]?.attributes?.unit_of_measurement || "kWh";
  }
  // All bars share one unit: that of the forecast sensors, or kWh if those are mixed.
  _scaleUnit() {
    const units = new Set(FORECAST_KEYS.map((k2) => this._entityId(k2)).filter((e4) => e4 && this.hass.states[e4]).map((e4) => this._entityUnit(e4)));
    return units.size === 1 ? [...units][0] : "kWh";
  }
  // Convert a sensor value to the unit of the scale (Wh, kWh and MWh only).
  _toScale(value, entity) {
    const from = this._entityUnit(entity);
    const to = this._scaleUnit();
    if (from === to || !ENERGY_UNITS[from] || !ENERGY_UNITS[to]) return value;
    return value * ENERGY_UNITS[from] / ENERGY_UNITS[to];
  }
  // Value of a configured entity in the unit of the scale, NaN if there is none.
  _scaledValue(key) {
    const entity = this._entityId(key);
    if (!entity) return NaN;
    return this._toScale(this._numericValue(this.hass.states[entity], this._valueAttribute(key)), entity);
  }
  // Value of an attribute in the unit of the scale.
  _scaledAttribute(entity, attribute) {
    if (!attribute) return NaN;
    return this._toScale(parseFloat(this.hass.states[entity]?.attributes?.[attribute]), entity);
  }
  _scaledInfoAttribute(entity) {
    return this._scaledAttribute(entity, this.config.forecast_attribute);
  }
  // In 'daily' mode today's row and the actual row share one scale.
  _todayMax() {
    const max = Math.max(...[this._scaledValue("entity_today"), this._scaledValue("entity_actual_today")].filter((v2) => !isNaN(v2)), 0);
    return max > 0 ? max : 1;
  }
  _allEntityIds() {
    return [...FORECAST_KEYS, "entity_remaining", "entity_actual_today"].map((k2) => this._entityId(k2)).filter(Boolean);
  }
  shouldUpdate(changedProperties) {
    if (changedProperties.has("config") || changedProperties.has("_refresh")) return true;
    if (this._cacheDate !== (/* @__PURE__ */ new Date()).toDateString()) return true;
    if (changedProperties.has("hass")) {
      const oldHass = changedProperties.get("hass");
      if (!oldHass || !this.config) return true;
      if (oldHass.locale?.language !== this.hass.locale?.language || oldHass.locale?.number_format !== this.hass.locale?.number_format) {
        this._weekdayCache = {};
        this._dateCache = {};
        return true;
      }
      for (const e4 of this._allEntityIds()) {
        if (oldHass.states[e4] !== this.hass.states[e4]) return true;
      }
    }
    return false;
  }
  _checkCacheDate() {
    const today = (/* @__PURE__ */ new Date()).toDateString();
    if (this._cacheDate !== today) {
      this._weekdayCache = {};
      this._dateCache = {};
      this._cacheDate = today;
    }
  }
  render() {
    this._checkCacheDate();
    if (this._configError) {
      const errorTitle = this._localize("error_config");
      const errorMsg = this._configError === "config_missing" ? this._localize("config_required") : this._localize("error_entity");
      return b2`
        <ha-card style="padding: 16px; background-color: var(--error-color, #e74c3c); color: var(--text-primary-color, white);">
            <div style="font-weight: bold; margin-bottom: 8px;">⚠️ ${errorTitle}</div>
            <div>${errorMsg}</div>
        </ha-card>`;
    }
    if (!this.hass) return b2``;
    const forecast = this._forecastItems();
    const maxValue = this._getForecastMaxValue();
    const fontVars = [
      this.config.value_font_size ? `--pv-value-font-size: ${this.config.value_font_size}` : "",
      this.config.day_font_size ? `--pv-day-font-size: ${this.config.day_font_size}` : ""
    ].filter(Boolean).join("; ");
    if (this.config.layout !== "bars") {
      return b2`
        <ha-card .header=${this.config.title || void 0}>
          <div class="layout-${this.config.layout} ${this.config.title ? "titled" : ""}" style="${fontVars}">
            ${this._renderLayout(forecast, maxValue)}
          </div>
        </ha-card>`;
    }
    return b2`
      <ha-card .header=${this.config.title || void 0}>
        <div class="forecast-rows" role="table" aria-label="${this._localize("forecast")}" style="${fontVars}">
          ${this.config.entity_actual_today && this.config.actual_indicator === "bar" ? this._renderActualBar(maxValue) : ""}
          ${this.config.entity_remaining && this.config.remaining_indicator === "bar" ? this._renderRemainingBar(maxValue) : ""}
          ${forecast.map((item) => this._renderForecastRow(item, maxValue))}
        </div>
      </ha-card>
    `;
  }
  _getThresholdColor(value) {
    const thresholds = this.config.color_thresholds || [];
    const sorted = [...thresholds].sort((a3, b3) => b3.value - a3.value);
    for (const t3 of sorted) {
      if (value >= t3.value) return t3.color;
    }
    return this.config.bar_color_start;
  }
  _renderForecastRow(item, maxValue) {
    const entityState = this.hass.states[item.entity];
    const value = this._numericValue(entityState, item.attribute);
    if (!entityState || isNaN(value) && ["unavailable", "unknown"].includes(entityState.state)) {
      return this._renderErrorRow(item, this.hass.localize(`state.default.${entityState?.state}`) || this._localize(entityState?.state || "unavailable"));
    }
    if (isNaN(value)) return this._renderErrorRow(item, this._localize("unknown"));
    const dayLabel = this._getDayLabel(item.offset);
    const scaled2 = this._toScale(value, item.entity);
    let rowMax = maxValue;
    if (this.config.scale_mode === "daily") rowMax = item.offset === 0 ? this._todayMax() : scaled2 > 0 ? scaled2 : 1;
    const barWidthVal = this._barWidth(scaled2, rowMax);
    let backgroundValue;
    if (this.config.bar_style === "solid") {
      backgroundValue = this._getThresholdColor(scaled2);
    } else if (this.config.bar_style === "tiered") {
      backgroundValue = this._getTieredBackground(rowMax);
    } else {
      backgroundValue = `linear-gradient(to right, ${this.config.bar_color_start}, ${this.config.bar_color_end})`;
    }
    const barStyle = `--bar-width: ${barWidthVal}%; --bar-bg: ${backgroundValue}; --animation-time: ${this.config.animation_duration}`;
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : "type-smooth";
    const barShapeClass = `shape-${this.config.bar_shape || "rounded"}`;
    const isFixedGradient = this.config.gradient_fixed || this.config.bar_style === "tiered";
    let attributeMarker = "";
    const info = this._scaledInfoAttribute(item.entity);
    if (!isNaN(info)) {
      attributeMarker = b2`<div class="attribute-marker" style="left: ${this._barWidth(info, rowMax)}%; --attr-color: ${this.config.attribute_color || "#f39c12"};"></div>`;
    }
    let remainingDot = "";
    let remainingText2 = "";
    const remainingEntity = this._entityId("entity_remaining");
    if (item.offset === 0 && this.config.remaining_indicator === "marker" && remainingEntity) {
      const remainingState = this.hass.states[remainingEntity];
      const remaining2 = this._numericValue(remainingState, this._valueAttribute("entity_remaining"));
      if (remainingState) {
        if (!isNaN(remaining2) && remaining2 >= 0 && value > 0) {
          const left = this._toScale(remaining2, remainingEntity);
          let positionPercent;
          if (this.config.remaining_inverted) {
            const ratio = Math.min(left / scaled2, 1);
            positionPercent = ratio * barWidthVal;
          } else {
            const consumed = Math.max(0, scaled2 - left);
            const ratio = consumed / scaled2;
            positionPercent = ratio * barWidthVal;
          }
          remainingDot = b2`
            <div class="remaining-dot" 
                 style="left: ${positionPercent}%; --marker-color: ${this.config.marker_color}"
                 title="${this._localize("remaining")}: ${this._formatValue(remaining2, remainingEntity)}">
            </div>`;
          remainingText2 = b2`
            <div class="remaining-text-inside" 
                 style="left: ${positionPercent}%;">
              ${this._formatValue(remaining2, remainingEntity)}
            </div>`;
        }
      }
    }
    let actualMarker = "";
    const actualEntity = this._entityId("entity_actual_today");
    if (item.offset === 0 && this.config.actual_indicator === "marker" && actualEntity) {
      const actual2 = this._numericValue(this.hass.states[actualEntity], this._valueAttribute("entity_actual_today"));
      if (!isNaN(actual2) && actual2 >= 0) {
        const actualPos = this._barWidth(this._toScale(actual2, actualEntity), rowMax);
        actualMarker = b2`
          <div class="actual-marker" style="left: ${actualPos}%; --actual-color: ${this.config.actual_color}"
               title="${this.config.actual_label || this._localize("actual")}: ${this._formatValue(actual2, actualEntity)}"></div>`;
      }
    }
    let displayValue = this._formatValue(value, item.entity);
    if (this.config.show_attribute_value && this.config.forecast_attribute && entityState.attributes[this.config.forecast_attribute] !== void 0) {
      const attrVal = parseFloat(entityState.attributes[this.config.forecast_attribute]);
      if (!isNaN(attrVal)) {
        displayValue += ` (${this._formatNumberOnly(attrVal)})`;
      }
    }
    return b2`
      <div class="forecast-row" role="row">
        <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${dayLabel}</div>
        <div class="bar-container ${barShapeClass} ${isFixedGradient ? "fixed-gradient" : ""}" role="cell">
          <div class="bar ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
          ${attributeMarker}
          ${actualMarker}
          ${remainingDot}${remainingText2}
          ${this.config.show_tooltips ? this._renderTooltip(value, item.entity, dayLabel) : ""}
        </div>
        <div class="value" role="cell">${displayValue}</div>
      </div>`;
  }
  _getTieredBackground(max, direction = "to right") {
    if (max <= 0) return this.config.bar_color_start;
    let thresholds = this.config.color_thresholds || [];
    thresholds = [...thresholds].sort((a3, b3) => a3.value - b3.value);
    if (thresholds.length === 0) return this.config.bar_color_start;
    let gradientStops = [];
    for (let i5 = 0; i5 < thresholds.length; i5++) {
      const current = thresholds[i5];
      const next = thresholds[i5 + 1];
      const startVal = current.value;
      const endVal = next ? next.value : max;
      const startP = Math.max(0, Math.min(startVal / max * 100, 100));
      const endP = Math.max(0, Math.min(endVal / max * 100, 100));
      if (endP > startP) {
        gradientStops.push(`${current.color} ${startP}%`);
        gradientStops.push(`${current.color} ${endP}%`);
      }
    }
    if (gradientStops.length === 0) return this.config.bar_color_start;
    return `linear-gradient(${direction}, ${gradientStops.join(", ")})`;
  }
  _renderErrorRow(item, errorMessage) {
    const dayLabel = this._getDayLabel(item.offset);
    return b2`
        <div class="forecast-row error" role="row">
            <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${dayLabel}</div>
            <div class="bar-container error" role="cell">
                <div class="error-text">${errorMessage}</div>
            </div>
            <div class="value error" role="cell">--</div>
        </div>`;
  }
  _renderRemainingBar(maxValue) {
    const remainingEntity = this._entityId("entity_remaining");
    const entityState = this.hass.states[remainingEntity];
    const remainingLabel = this.config.remaining_label || this._localize("remaining");
    const remaining2 = this._numericValue(entityState, this._valueAttribute("entity_remaining"));
    if (!entityState || isNaN(remaining2) && ["unavailable", "unknown"].includes(entityState.state)) {
      return this._errorBar(remainingLabel, this.hass.localize(`state.default.${entityState?.state}`) || this._localize("unavailable"));
    }
    if (isNaN(remaining2)) return this._errorBar(remainingLabel, this._localize("unknown"));
    const belowThreshold = this.config.remaining_threshold !== null && remaining2 <= this.config.remaining_threshold;
    const start = belowThreshold ? this.config.remaining_low_color_start : this.config.remaining_color_start;
    const end = belowThreshold ? this.config.remaining_low_color_end : this.config.remaining_color_end;
    const barStyle = `--bar-width: ${this._barWidth(this._toScale(remaining2, remainingEntity), maxValue)}%; --bar-bg: linear-gradient(to left, ${start}, ${end}); --animation-time: ${this.config.animation_duration}`;
    const blinkClass = belowThreshold && this.config.remaining_blink ? "blink" : "";
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : "type-smooth";
    const barShapeClass = `shape-${this.config.bar_shape || "rounded"}`;
    return b2`
        <div class="forecast-row">
            <div class="day" style="min-width: ${this.config.day_column_width}">${remainingLabel}</div>
            <div class="bar-container rtl ${barShapeClass} ${this.config.gradient_fixed || this.config.bar_style === "tiered" ? "fixed-gradient" : ""}">
                <div class="bar ${blinkClass} ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
                ${this.config.show_tooltips ? this._renderTooltip(remaining2, remainingEntity, remainingLabel, "remaining") : ""}
            </div>
            <div class="value">${this._formatValue(remaining2, remainingEntity)}</div>
        </div>`;
  }
  // Actual production today as its own row, filled left-to-right (issue #39).
  _renderActualBar(maxValue) {
    const actualEntity = this._entityId("entity_actual_today");
    const entityState = this.hass.states[actualEntity];
    const label = this.config.actual_label || this._localize("actual");
    const actual2 = this._numericValue(entityState, this._valueAttribute("entity_actual_today"));
    if (!entityState || isNaN(actual2) && ["unavailable", "unknown"].includes(entityState.state)) {
      return this._errorBar(label, this.hass.localize(`state.default.${entityState?.state}`) || this._localize("unavailable"));
    }
    if (isNaN(actual2)) return this._errorBar(label, this._localize("unknown"));
    const rowMax = this.config.scale_mode === "daily" && this._entityId("entity_today") ? this._todayMax() : maxValue;
    const barStyle = `--bar-width: ${this._barWidth(this._toScale(actual2, actualEntity), rowMax)}%; --bar-bg: ${this.config.actual_color}; --animation-time: ${this.config.animation_duration}`;
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : "type-smooth";
    const barShapeClass = `shape-${this.config.bar_shape || "rounded"}`;
    return b2`
        <div class="forecast-row" role="row">
            <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${label}</div>
            <div class="bar-container ${barShapeClass}" role="cell">
                <div class="bar ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
                ${this.config.show_tooltips ? this._renderTooltip(actual2, actualEntity, label, "actual") : ""}
            </div>
            <div class="value" role="cell">${this._formatValue(actual2, actualEntity)}</div>
        </div>`;
  }
  _errorBar(label, msg) {
    return b2`
        <div class="forecast-row error">
            <div class="day" style="min-width: ${this.config.day_column_width}">${label}</div>
            <div class="bar-container error">
                <div class="error-text">${msg}</div>
            </div>
            <div class="value error">--</div>
        </div>`;
  }
  _renderTooltip(value, entity, dayLabel, kind = "forecast") {
    const state = this.hass.states[entity];
    let lastUpdated = this._localize("unknown");
    if (state?.last_updated) lastUpdated = new Date(state.last_updated).toLocaleString(this.hass.locale?.language || void 0);
    return b2`
        <div class="tooltip">
            <div class="tooltip-content">
                <strong>${dayLabel}</strong><br>
                ${this._localize(kind)}: ${this._formatValue(value, entity)}<br>
                <small>${this._localize("last_updated")}: ${lastUpdated}</small>
            </div>
        </div>`;
  }
  _numberLocale() {
    const format = this.hass.locale?.number_format;
    if (format === "system") return void 0;
    return NUMBER_LOCALES[format] || this.hass.locale?.language || "en";
  }
  _formatNumberOnly(value, digits = 1) {
    const options = { minimumFractionDigits: digits, maximumFractionDigits: digits };
    if (this.hass.locale?.number_format === "none") return new Intl.NumberFormat("en-US", { ...options, useGrouping: false }).format(value);
    return new Intl.NumberFormat(this._numberLocale(), options).format(value);
  }
  _formatValue(value, entity) {
    return `${this._formatNumberOnly(value)} ${this._entityUnit(entity)}`;
  }
  _renderLayout(forecast, maxValue) {
    switch (this.config.layout) {
      case "columns":
        return this._renderColumns(forecast, maxValue);
      case "ring":
        return this._renderRing(forecast, maxValue);
      case "range":
        return renderRange(this, forecast, maxValue);
      case "suns":
        return renderSuns(this, forecast, maxValue);
      case "clock":
        return renderClock(this, forecast);
      case "curve":
        return renderCurve(this, forecast);
      case "heatmap":
        return renderHeatmap(this, forecast);
      default:
        return renderRidge(this, forecast);
    }
  }
  // ---------- Layout "columns" ----------
  // Forecast of one day for the columns and ring layouts, in the unit of the scale.
  _dayData(item, maxValue) {
    const stateObj = this.hass.states[item.entity];
    const value = this._toScale(this._numericValue(stateObj, item.attribute), item.entity);
    return {
      ...item,
      value,
      label: this._getDayLabel(item.offset),
      ok: !isNaN(value),
      percent: isNaN(value) ? 0 : Math.max(0, this._barWidth(value, maxValue))
    };
  }
  _dayTitle(day) {
    return `${day.label}: ${day.ok ? `${this._formatNumberOnly(day.value)} ${this._scaleUnit()}` : this._localize("unavailable")}`;
  }
  _renderColumns(forecast, maxValue) {
    const days = forecast.map((item) => this._dayData(item, maxValue));
    const digits = days.length > 7 ? 0 : 1;
    const actual2 = this._scaledValue("entity_actual_today");
    const shape = `shape-${this.config.bar_shape || "rounded"}`;
    const fixed = this.config.bar_style === "tiered" || this.config.bar_style === "gradient" && this.config.gradient_fixed;
    return b2`
      <div class="columns ${days.length > 7 ? "dense" : ""}" role="list" aria-label="${this._localize("forecast")}">
        ${days.map((day) => {
      const info = this._scaledInfoAttribute(day.entity);
      let background;
      if (this.config.bar_style === "solid") background = this._getThresholdColor(day.value);
      else if (this.config.bar_style === "tiered") background = this._getTieredBackground(maxValue, "to top");
      else background = `linear-gradient(to top, ${this.config.bar_color_start}, ${this.config.bar_color_end})`;
      return b2`
            <div class="column ${day.offset === 0 ? "today" : ""} ${day.ok ? "" : "error"}" role="listitem" title="${this._dayTitle(day)}">
              <div class="column-value">${day.ok ? this._formatNumberOnly(day.value, digits) : "--"}</div>
              <div class="column-track ${shape} ${fixed ? "fixed-gradient" : ""}">
                <div class="column-fill ${shape} type-${this.config.bar_type || "smooth"}"
                     style="--bar-height: ${day.percent}%; --bar-bg: ${background}; --animation-time: ${this.config.animation_duration}"></div>
                ${!isNaN(info) ? b2`<div class="column-marker" style="bottom: ${this._barWidth(info, maxValue)}%; background: ${this.config.attribute_color}"></div>` : ""}
                ${day.offset === 0 && !isNaN(actual2) ? b2`<div class="column-marker" style="bottom: ${this._barWidth(actual2, maxValue)}%; background: ${this.config.actual_color}"></div>` : ""}
              </div>
              <div class="column-day">${day.label}</div>
            </div>`;
    })}
      </div>
      <div class="facts">
        ${this._renderFacts()}
        <span class="unit">${this._scaleUnit()}</span>
      </div>`;
  }
  // Actual and remaining value of today as text, for the columns and ring layouts.
  _renderFacts() {
    const facts2 = [
      ["entity_actual_today", this.config.actual_label || this._localize("actual"), this.config.actual_color],
      ["entity_remaining", this.config.remaining_label || this._localize("remaining"), null]
    ];
    return facts2.filter(([key]) => this._entityId(key)).map(([key, label, color2]) => {
      const entity = this._entityId(key);
      const value = this._numericValue(this.hass.states[entity], this._valueAttribute(key));
      const low = key === "entity_remaining" && this.config.remaining_threshold !== null && value <= this.config.remaining_threshold;
      return b2`
        <span class="fact">
          ${color2 ? b2`<i style="background: ${color2}"></i>` : ""}${label}
          <b style="${low ? `color: ${this.config.remaining_low_color_start}` : ""}">${isNaN(value) ? "--" : this._formatValue(value, entity)}</b>
        </span>`;
    });
  }
  // ---------- Layout "ring" ----------
  _ringSvg(percent, color2, width) {
    const p3 = Math.max(0, Math.min(percent, 100));
    const radius = 50 - width / 2;
    return b2`
      <svg viewBox="0 0 100 100" aria-hidden="true">
        ${w`<circle class="ring-track" cx="50" cy="50" r="${radius}" stroke-width="${width}"></circle>`}
        ${p3 > 0 ? w`<circle class="ring-fill" cx="50" cy="50" r="${radius}" stroke-width="${width}" stroke-linecap="${this.config.bar_shape === "sharp" ? "butt" : "round"}"
          pathLength="100" stroke-dasharray="${p3} 100" style="stroke: ${color2}; --animation-time: ${this.config.animation_duration}"></circle>` : ""}
      </svg>`;
  }
  // Share of today's forecast already produced: from the actual sensor, else from the remaining one.
  _todayProgress(today) {
    if (!(today > 0)) return NaN;
    if (this._entityId("entity_actual_today")) return this._scaledValue("entity_actual_today") / today * 100;
    return Math.max(0, today - this._scaledValue("entity_remaining")) / today * 100;
  }
  _dayColor(value) {
    return this.config.bar_style === "gradient" ? this.config.forecast_color : this._getThresholdColor(value);
  }
  _renderRing(forecast, maxValue) {
    const days = forecast.map((item) => this._dayData(item, maxValue));
    const today = days.find((d3) => d3.offset === 0);
    const others = days.filter((d3) => d3 !== today);
    const unit = this._scaleUnit();
    const hasProgress = this._entityId("entity_actual_today") || this._entityId("entity_remaining");
    let main = "";
    if (today) {
      const progress = this._todayProgress(today.value);
      const total = today.ok ? `${this._formatNumberOnly(today.value)} ${unit}` : "--";
      const headline = hasProgress ? isNaN(progress) ? "--" : `${Math.round(progress)} %` : today.ok ? this._formatNumberOnly(today.value) : "--";
      main = b2`
        <div class="ring-main">
          <div class="ring-big" title="${this._dayTitle(today)}">
            ${hasProgress ? this._ringSvg(progress || 0, this.config.actual_color, 11) : this._ringSvg(today.percent, this._dayColor(today.value), 11)}
            <div class="ring-center">
              <b>${headline}</b>
              <span>${hasProgress ? `${this._localize("of")} ${total}` : unit}</span>
            </div>
          </div>
          <div class="ring-side">
            <strong>${today.label}</strong>
            ${this._renderFacts()}
          </div>
        </div>`;
    }
    return b2`
      ${main}
      ${others.length ? b2`
        <div class="ring-days" role="list" aria-label="${this._localize("forecast")} (${unit})">
          ${others.map((day) => b2`
            <div class="ring-day" role="listitem" title="${this._dayTitle(day)}">
              <div class="ring-small">
                ${this._ringSvg(day.percent, this._dayColor(day.value), 12)}
                <div class="ring-center"><b>${day.ok ? this._formatNumberOnly(day.value, 0) : "--"}</b></div>
              </div>
              <span>${day.label}</span>
            </div>`)}
        </div>` : ""}`;
  }
  _getDayLabel(offset) {
    if (this.config.display_mode === "date") return this._getDateLabel(offset);
    if (this.config.display_mode === "date_weekday") return `${this._getDateLabel(offset)} (${this._getWeekdayName(offset)})`;
    if (this.config.display_mode === "relative") return this._getRelativeLabel(offset);
    return this._getWeekdayName(offset);
  }
  _getWeekdayName(offset) {
    const locale = this.hass.locale?.language || "en";
    const cacheKey = `weekday-${offset}-${locale}-${this.config.weekday_format}`;
    if (!this._weekdayCache[cacheKey]) {
      const date = /* @__PURE__ */ new Date();
      date.setDate(date.getDate() + offset);
      this._weekdayCache[cacheKey] = date.toLocaleDateString(locale, { weekday: this.config.weekday_format });
    }
    return this._weekdayCache[cacheKey];
  }
  _getDateLabel(offset) {
    const locale = this.hass.locale?.language || "en";
    const cacheKey = `date-${offset}-${locale}-${this.config.date_format}`;
    if (!this._dateCache[cacheKey]) {
      const date = /* @__PURE__ */ new Date();
      date.setDate(date.getDate() + offset);
      this._dateCache[cacheKey] = date.toLocaleDateString(locale, { day: "numeric", month: this.config.date_format === "numeric" ? "numeric" : "short" });
    }
    return this._dateCache[cacheKey];
  }
  _getRelativeLabel(offset) {
    if (offset === 0) return this._localize("today");
    if (offset === 1) return this.config.relative_plus_one ? "+1d" : this._localize("tomorrow");
    return `+${offset}d`;
  }
  _getForecastMaxValue() {
    if (!this.hass || !this.config) return 100;
    const configMax = parseFloat(this.config.max_value);
    const extra = { bars: this.config.forecast_attribute, columns: this.config.forecast_attribute, range: this.config.range_high_attribute }[this.config.layout];
    const values = [...FORECAST_KEYS, "entity_actual_today"].flatMap((key) => [this._scaledValue(key), key === "entity_actual_today" ? NaN : this._scaledAttribute(this._entityId(key), extra)]).filter((v2) => !isNaN(v2));
    const dataMax = values.length > 0 ? Math.max(...values) : 0;
    if (this.config.scale_mode === "auto") {
      return dataMax > 0 ? this._roundUp5(dataMax) : 100;
    }
    if (!isNaN(configMax) && configMax > 0) {
      return Math.max(configMax, dataMax);
    }
    if (dataMax > 0) return this._roundUp5(dataMax);
    return 100;
  }
  _roundUp5(value) {
    if (value <= 0) return 5;
    return Math.ceil(value / 5) * 5;
  }
  _barWidth(val, max) {
    if (max <= 0) return 0;
    return Math.min(val / max * 100, 100);
  }
};
__publicField(ClockPvForecastCard, "properties", { hass: {}, config: {}, _refresh: { state: true } });
__publicField(ClockPvForecastCard, "styles", [layoutStyles, i`
    .forecast-rows { display: grid; grid-template-columns: fit-content(45%) 1fr auto; row-gap: 0.4em; column-gap: 0.8em; padding: 1em; isolation: isolate; align-items: center; }
    .forecast-row { display: contents; }
    .forecast-row.error > * { opacity: 0.6; }
    .day { text-align: right; font-weight: bold; color: var(--primary-text-color); font-size: var(--pv-day-font-size, inherit); }
    .bar-container { width: 100%; height: 14px; background: var(--divider-color, #eee); border-radius: 7px; position: relative; overflow: visible; container-type: inline-size; }
    .bar-container.rtl { direction: rtl; }
    .bar-container.error { display: flex; align-items: center; justify-content: center; overflow: hidden; }
    
    .bar { height: 100%; border-radius: 7px; width: 0%; background: var(--bar-bg); animation: fill-bar var(--animation-time) ease-out forwards; }
    .bar-container.shape-sharp, .bar.shape-sharp { border-radius: 0; }
    .bar-container.fixed-gradient .bar { background-size: 100cqi; }
    .bar.blink { animation: fill-bar var(--animation-time) ease-out forwards, blink 1s infinite; }
    
    /* Bar Types */
    .bar.type-segmented {
      -webkit-mask-image: repeating-linear-gradient(to right, black 0, black 8px, transparent 8px, transparent 10px);
      mask-image: repeating-linear-gradient(to right, black 0, black 8px, transparent 8px, transparent 10px);
    }
    .bar.type-digital {
      -webkit-mask-image: repeating-linear-gradient(to right, black 0, black 3px, transparent 3px, transparent 4px);
      mask-image: repeating-linear-gradient(to right, black 0, black 3px, transparent 3px, transparent 4px);
    }

    .attribute-marker { position: absolute; top: 0; bottom: 0; width: 4px; background: var(--attr-color, #f39c12); opacity: 0.8; z-index: 5; transform: translateX(-50%); box-shadow: 0 0 4px rgba(0,0,0,0.4); border-radius: 2px; }
    .actual-marker { position: absolute; top: -2px; bottom: -2px; width: 3px; background: var(--actual-color, #8e44ad); z-index: 4; transform: translateX(-50%); border-radius: 2px; box-shadow: 0 0 3px rgba(0,0,0,0.4); }
    .remaining-dot { position: absolute; top: 50%; transform: translate(-50%, -50%); width: 10px; height: 10px; border-radius: 50%; background: var(--marker-color, #2c3e50); border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); z-index: 2; cursor: help; }
    .remaining-text-inside { position: absolute; bottom: 100%; left: 0; transform: translate(-50%, -2px); background: rgba(0, 0, 0, 0.7); color: white; border-radius: 3px; font-size: 0.65em; font-weight: bold; padding: 1px 4px; z-index: 10; pointer-events: none; white-space: nowrap; }
    .value { min-width: 4.5em; text-align: right; font-size: var(--pv-value-font-size, 0.85em); font-weight: bold; white-space: nowrap; color: var(--secondary-text-color); }
    .value.error { color: var(--error-color, #e74c3c); }
    .error-text { font-size: 0.7em; color: var(--error-color, #e74c3c); text-align: center; }
    .tooltip { position: absolute; top: -60px; left: 50%; transform: translateX(-50%); background: var(--card-background-color, white); border: 1px solid var(--divider-color, #eee); border-radius: 4px; padding: 8px; font-size: 0.8em; box-shadow: 0 2px 8px rgba(0,0,0,0.15); opacity: 0; pointer-events: none; transition: opacity 0.2s; z-index: 20; white-space: nowrap; color: var(--primary-text-color); }
    .bar-container:hover .tooltip { opacity: 1; }
    .tooltip-content { text-align: center; }

    /* Layouts "columns" and "ring" */
    .layout-columns, .layout-ring { padding: 1em; color: var(--primary-text-color); }
    .titled { padding-top: 0; }
    .columns { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 0.6em; }
    .columns.dense { gap: 0.25em; }
    .column { display: flex; flex-direction: column; align-items: center; min-width: 0; text-align: center; }
    .column.error { opacity: 0.6; }
    .column-value { font-size: var(--pv-value-font-size, 0.85em); font-weight: bold; white-space: nowrap; margin-bottom: 0.35em; }
    .column-track { position: relative; width: 100%; max-width: 44px; height: 120px; background: var(--divider-color, #eee); border-radius: 8px; container-type: size; }
    .column-fill { position: absolute; left: 0; right: 0; bottom: 0; height: var(--bar-height); background: var(--bar-bg); border-radius: 8px; animation: grow-column var(--animation-time) ease-out; }
    .column-track.fixed-gradient .column-fill { background-size: 100% 100cqb; background-position: bottom; background-repeat: no-repeat; }
    .column-track.shape-sharp, .column-fill.shape-sharp { border-radius: 0; }
    .column-fill.type-segmented { -webkit-mask-image: repeating-linear-gradient(to top, black 0, black 8px, transparent 8px, transparent 10px); mask-image: repeating-linear-gradient(to top, black 0, black 8px, transparent 8px, transparent 10px); }
    .column-fill.type-digital { -webkit-mask-image: repeating-linear-gradient(to top, black 0, black 3px, transparent 3px, transparent 4px); mask-image: repeating-linear-gradient(to top, black 0, black 3px, transparent 3px, transparent 4px); }
    .column-marker { position: absolute; left: -3px; right: -3px; height: 3px; border-radius: 2px; transform: translateY(50%); box-shadow: 0 0 0 1px var(--card-background-color, white); }
    .column-day { font-size: var(--pv-day-font-size, 0.85em); color: var(--secondary-text-color); margin-top: 0.4em; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
    .columns.dense .column-day { font-size: var(--pv-day-font-size, 0.7em); }
    .columns.dense .column-value { font-size: var(--pv-value-font-size, 0.75em); }
    .column.today .column-day { font-weight: bold; color: var(--primary-text-color); }
    .facts { display: flex; flex-wrap: wrap; gap: 0.2em 1.2em; margin-top: 0.8em; font-size: 0.85em; color: var(--secondary-text-color); }
    .fact b { color: var(--primary-text-color); white-space: nowrap; }
    .fact i { display: inline-block; width: 0.7em; height: 0.7em; border-radius: 50%; margin-right: 0.4em; }
    .facts .unit { margin-left: auto; }
    .ring-main { display: flex; align-items: center; justify-content: center; gap: 1.5em; }
    .ring-big { position: relative; width: 136px; flex: none; }
    .ring-side { display: flex; flex-direction: column; gap: 0.6em; min-width: 0; color: var(--secondary-text-color); font-size: 0.9em; }
    .ring-side strong { color: var(--primary-text-color); font-size: 1.15em; }
    .ring-side .fact b { display: block; font-size: 1.25em; }
    .ring-main svg, .ring-days svg { display: block; width: 100%; transform: rotate(-90deg); }
    .ring-track, .ring-fill { fill: none; }
    .ring-track { stroke: var(--divider-color, #eee); }
    .ring-fill { animation: grow-ring var(--animation-time) ease-out; }
    .ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .ring-big b { font-size: 1.8em; line-height: 1.2; }
    .ring-big span { font-size: 0.8em; color: var(--secondary-text-color); }
    .ring-days { display: grid; grid-template-columns: repeat(auto-fit, minmax(44px, 1fr)); gap: 0.8em 0.4em; margin-top: 1.2em; }
    .ring-main:empty + .ring-days, .ring-days:first-child { margin-top: 0; }
    .ring-day { display: flex; flex-direction: column; align-items: center; gap: 0.3em; min-width: 0; text-align: center; font-size: var(--pv-day-font-size, 0.8em); color: var(--secondary-text-color); }
    .ring-day > span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
    .ring-small { position: relative; width: 44px; color: var(--primary-text-color); }
    .ring-small b { font-size: 13px; }
    @keyframes grow-column { from { height: 0; } }
    @keyframes grow-ring { from { stroke-dasharray: 0 100; } }
    @media (prefers-reduced-motion: reduce) { .bar, .bar.blink { animation-duration: 0s; } .bar.blink { animation: fill-bar 0s forwards; } .column-fill, .ring-fill { animation: none; } }
    @keyframes fill-bar { to { width: var(--bar-width); } }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
    @media (max-width: 480px) { .forecast-rows { row-gap: 0.2em; padding: 0.5em; } .remaining-dot { width: 8px; height: 8px; border-width: 1px; } .remaining-text-inside { font-size: 0.6em; } .value { font-size: var(--pv-value-font-size, 0.75em); width: 3.5em; } .day { font-size: var(--pv-day-font-size, 0.85em); } .tooltip { top: -50px; font-size: 0.7em; } }
    @media (max-width: 320px) { .forecast-rows { row-gap: 0.1em; column-gap: 0.4em; padding: 0.3em; } .remaining-dot { width: 6px; height: 6px; border-width: 1px; } .remaining-text-inside { font-size: 0.55em; } }
  `]);
if (!customElements.get("clock-pv-forecast-card-editor")) {
  customElements.define("clock-pv-forecast-card-editor", ClockPvForecastCardEditor);
}
if (!customElements.get("clock-pv-forecast-card")) {
  customElements.define("clock-pv-forecast-card", ClockPvForecastCard);
}
window.customCards = window.customCards || [];
if (!window.customCards.some((c4) => c4.type === "clock-pv-forecast-card")) {
  window.customCards.push({
    type: "clock-pv-forecast-card",
    name: "Clock PV Forecast Card",
    description: "A solar forecast card displaying PV yield predictions",
    preview: false,
    documentationURL: "https://github.com/dropqube/pv-forecast-card"
  });
}
