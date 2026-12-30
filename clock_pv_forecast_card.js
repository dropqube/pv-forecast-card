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
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ??= []).push(t3);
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
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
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
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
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
      if (false === e4 && (h3 = this[t3]), i5 ??= r4.getPropertyOptions(t3), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r4._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e4, wrapped: h3 }, r4) {
    i5 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t3) && (this._$Ej.set(t3, r4 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r4) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e4 && this._$Em !== t3 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t3));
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
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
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
    this._$Eq &&= this._$Eq.forEach((t4) => this._$ET(t4, this[t4])), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.2");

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
  return h3?.constructor !== o5 && (h3?._$AO?.(false), void 0 === o5 ? h3 = void 0 : (h3 = new o5(t3), h3._$AT(t3, s4, e4)), void 0 !== e4 ? (s4._$Co ??= [])[e4] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e4)), i5;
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
      for (t3 = h3[0], n4 = 0; n4 < h3.length - 1; n4++) r4 = M(this, e5[s4 + n4], i5, n4), r4 === E && (r4 = this._$AH[n4]), o5 ||= !a2(r4) || r4 !== this._$AH[n4], r4 === A ? t3 = A : t3 !== A && (t3 += (r4 ?? "") + h3[n4 + 1]), this._$AH[n4] = r4;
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
B?.(S2, k), (t2.litHtmlVersions ??= []).push("3.3.3");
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
    const t3 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t3.firstChild, t3;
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
(s3.litElementVersions ??= []).push("4.2.2");

// node_modules/lit-html/is-server.js
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */

// src/clock_pv_forecast_card.js
var CARD_VERSION = "2.2.0";
console.info(`\u{1F4E6} clock-pv-forecast-card v${CARD_VERSION} loaded`);
var FORECAST_KEYS = ["entity_today", "entity_tomorrow", ...Array.from({ length: 11 }, (_2, i5) => `entity_day${i5 + 3}`)];
var ENERGY_UNITS = { Wh: 1e-3, kWh: 1, MWh: 1e3 };
var NUMBER_LOCALES = { comma_decimal: ["en-US", "en"], decimal_comma: ["de", "es", "it"], space_comma: ["fr", "sv", "cs"], quote_decimal: ["de-CH"] };
var LAYOUTS = ["bars", "columns", "ring"];
var translations = {
  en: { of: "of", forecast: "Forecast", remaining: "Remaining", last_updated: "Last updated", today: "Today", tomorrow: "Tomorrow", error_config: "Configuration Error", error_entity: "At least one forecast entity must be defined", unavailable: "Unavailable", unknown: "Unknown", actual: "Actual", config_required: "Configuration is required" },
  de: { of: "von", forecast: "Prognose", remaining: "Rest", last_updated: "Zuletzt aktualisiert", today: "Heute", tomorrow: "Morgen", error_config: "Konfigurationsfehler", error_entity: "Mindestens eine Prognose-Entit\xE4t muss definiert sein", unavailable: "Nicht verf\xFCgbar", unknown: "Unbekannt", actual: "Ist", config_required: "Konfiguration erforderlich" },
  fr: { of: "sur", forecast: "Pr\xE9visions", remaining: "Restant", last_updated: "Derni\xE8re mise \xE0 jour", today: "Aujourd'hui", tomorrow: "Demain", error_config: "Erreur de configuration", error_entity: "Au moins une entit\xE9 de pr\xE9vision doit \xEAtre d\xE9finie", unavailable: "Indisponible", unknown: "Inconnu", actual: "R\xE9el", config_required: "Configuration requise" },
  es: { of: "de", forecast: "Pron\xF3stico", remaining: "Restante", last_updated: "\xDAltima actualizaci\xF3n", today: "Hoy", tomorrow: "Ma\xF1ana", error_config: "Error de configuraci\xF3n", error_entity: "Debe definirse al menos una entidad de pron\xF3stico", unavailable: "No disponible", unknown: "Desconocido", actual: "Real", config_required: "Se requiere configuraci\xF3n" },
  it: { of: "di", forecast: "Previsione", remaining: "Rimanente", last_updated: "Ultimo aggiornamento", today: "Oggi", tomorrow: "Domani", error_config: "Errore di configurazione", error_entity: "Deve essere definita almeno un'entit\xE0 di previsione", unavailable: "Non disponibile", unknown: "Sconosciuto", actual: "Effettivo", config_required: "Configurazione richiesta" },
  nl: { of: "van", forecast: "Verwachting", remaining: "Resterend", last_updated: "Laatst bijgewerkt", today: "Vandaag", tomorrow: "Morgen", error_config: "Configuratiefout", error_entity: "Ten minste \xE9\xE9n prognose-entiteit moet worden gedefinieerd", unavailable: "Niet beschikbaar", unknown: "Onbekend", actual: "Werkelijk", config_required: "Configuratie vereist" }
};
var ClockPvForecastCard = class extends i4 {
  static properties = { hass: {}, config: {} };
  static getConfigElement() {
    return document.createElement("clock-pv-forecast-card-editor");
  }
  static getStubConfig() {
    return {
      entity_today: "sensor.energy_production_today",
      entity_tomorrow: "sensor.energy_production_tomorrow",
      max_value: 50,
      display_mode: "weekday",
      bar_style: "gradient",
      bar_type: "smooth"
    };
  }
  // Masonry view: 1 unit = 50px. Each row is roughly 22px high plus padding/header.
  getCardSize() {
    if (!this.config) return 1;
    if (this.config.layout !== "bars") return (this.config.layout === "ring" ? 5 : 4) + (this.config.title ? 1 : 0);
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
    const given = Object.fromEntries(Object.entries(config).filter(([, v2]) => v2 !== void 0));
    this.config = {
      layout: "bars",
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
      scale_mode: "fixed",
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
      day_font_size: null,
      ...given
    };
    if (!LAYOUTS.includes(this.config.layout)) this.config.layout = "bars";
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
  // Value of the info attribute (forecast_attribute) in the unit of the scale.
  _scaledInfoAttribute(entity) {
    if (!this.config.forecast_attribute) return NaN;
    return this._toScale(parseFloat(this.hass.states[entity]?.attributes?.[this.config.forecast_attribute]), entity);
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
    if (changedProperties.has("config")) return true;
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
    const forecast = [];
    FORECAST_KEYS.forEach((key, offset) => {
      const entity = this._entityId(key);
      if (entity) forecast.push({ offset, entity, attribute: this._valueAttribute(key) });
    });
    const maxValue = this._getForecastMaxValue();
    const fontVars = [
      this.config.value_font_size ? `--pv-value-font-size: ${this.config.value_font_size}` : "",
      this.config.day_font_size ? `--pv-day-font-size: ${this.config.day_font_size}` : ""
    ].filter(Boolean).join("; ");
    if (this.config.layout !== "bars") {
      return b2`
        <ha-card .header=${this.config.title || void 0}>
          <div class="layout-${this.config.layout}" style="${fontVars}">
            ${this.config.layout === "ring" ? this._renderRing(forecast, maxValue) : this._renderColumns(forecast, maxValue)}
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
    const scaled = this._toScale(value, item.entity);
    let rowMax = maxValue;
    if (this.config.scale_mode === "daily") rowMax = item.offset === 0 ? this._todayMax() : scaled > 0 ? scaled : 1;
    const barWidthVal = this._barWidth(scaled, rowMax);
    let backgroundValue;
    if (this.config.bar_style === "solid") {
      backgroundValue = this._getThresholdColor(scaled);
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
    let remainingText = "";
    const remainingEntity = this._entityId("entity_remaining");
    if (item.offset === 0 && this.config.remaining_indicator === "marker" && remainingEntity) {
      const remainingState = this.hass.states[remainingEntity];
      const remaining = this._numericValue(remainingState, this._valueAttribute("entity_remaining"));
      if (remainingState) {
        if (!isNaN(remaining) && remaining >= 0 && value > 0) {
          const left = this._toScale(remaining, remainingEntity);
          let positionPercent;
          if (this.config.remaining_inverted) {
            const ratio = Math.min(left / scaled, 1);
            positionPercent = ratio * barWidthVal;
          } else {
            const consumed = Math.max(0, scaled - left);
            const ratio = consumed / scaled;
            positionPercent = ratio * barWidthVal;
          }
          remainingDot = b2`
            <div class="remaining-dot" 
                 style="left: ${positionPercent}%; --marker-color: ${this.config.marker_color}"
                 title="${this._localize("remaining")}: ${this._formatValue(remaining, remainingEntity)}">
            </div>`;
          remainingText = b2`
            <div class="remaining-text-inside" 
                 style="left: ${positionPercent}%;">
              ${this._formatValue(remaining, remainingEntity)}
            </div>`;
        }
      }
    }
    let actualMarker = "";
    const actualEntity = this._entityId("entity_actual_today");
    if (item.offset === 0 && this.config.actual_indicator === "marker" && actualEntity) {
      const actual = this._numericValue(this.hass.states[actualEntity], this._valueAttribute("entity_actual_today"));
      if (!isNaN(actual) && actual >= 0) {
        const actualPos = this._barWidth(this._toScale(actual, actualEntity), rowMax);
        actualMarker = b2`
          <div class="actual-marker" style="left: ${actualPos}%; --actual-color: ${this.config.actual_color}"
               title="${this.config.actual_label || this._localize("actual")}: ${this._formatValue(actual, actualEntity)}"></div>`;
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
          ${remainingDot}${remainingText}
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
    const remaining = this._numericValue(entityState, this._valueAttribute("entity_remaining"));
    if (!entityState || isNaN(remaining) && ["unavailable", "unknown"].includes(entityState.state)) {
      return this._errorBar(remainingLabel, this.hass.localize(`state.default.${entityState?.state}`) || this._localize("unavailable"));
    }
    if (isNaN(remaining)) return this._errorBar(remainingLabel, this._localize("unknown"));
    const belowThreshold = this.config.remaining_threshold !== null && remaining <= this.config.remaining_threshold;
    const start = belowThreshold ? this.config.remaining_low_color_start : this.config.remaining_color_start;
    const end = belowThreshold ? this.config.remaining_low_color_end : this.config.remaining_color_end;
    const barStyle = `--bar-width: ${this._barWidth(this._toScale(remaining, remainingEntity), maxValue)}%; --bar-bg: linear-gradient(to left, ${start}, ${end}); --animation-time: ${this.config.animation_duration}`;
    const blinkClass = belowThreshold && this.config.remaining_blink ? "blink" : "";
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : "type-smooth";
    const barShapeClass = `shape-${this.config.bar_shape || "rounded"}`;
    return b2`
        <div class="forecast-row">
            <div class="day" style="min-width: ${this.config.day_column_width}">${remainingLabel}</div>
            <div class="bar-container rtl ${barShapeClass} ${this.config.gradient_fixed || this.config.bar_style === "tiered" ? "fixed-gradient" : ""}">
                <div class="bar ${blinkClass} ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
                ${this.config.show_tooltips ? this._renderTooltip(remaining, remainingEntity, remainingLabel, "remaining") : ""}
            </div>
            <div class="value">${this._formatValue(remaining, remainingEntity)}</div>
        </div>`;
  }
  // Actual production today as its own row, filled left-to-right (issue #39).
  _renderActualBar(maxValue) {
    const actualEntity = this._entityId("entity_actual_today");
    const entityState = this.hass.states[actualEntity];
    const label = this.config.actual_label || this._localize("actual");
    const actual = this._numericValue(entityState, this._valueAttribute("entity_actual_today"));
    if (!entityState || isNaN(actual) && ["unavailable", "unknown"].includes(entityState.state)) {
      return this._errorBar(label, this.hass.localize(`state.default.${entityState?.state}`) || this._localize("unavailable"));
    }
    if (isNaN(actual)) return this._errorBar(label, this._localize("unknown"));
    const rowMax = this.config.scale_mode === "daily" && this._entityId("entity_today") ? this._todayMax() : maxValue;
    const barStyle = `--bar-width: ${this._barWidth(this._toScale(actual, actualEntity), rowMax)}%; --bar-bg: ${this.config.actual_color}; --animation-time: ${this.config.animation_duration}`;
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : "type-smooth";
    const barShapeClass = `shape-${this.config.bar_shape || "rounded"}`;
    return b2`
        <div class="forecast-row" role="row">
            <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${label}</div>
            <div class="bar-container ${barShapeClass}" role="cell">
                <div class="bar ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
                ${this.config.show_tooltips ? this._renderTooltip(actual, actualEntity, label, "actual") : ""}
            </div>
            <div class="value" role="cell">${this._formatValue(actual, actualEntity)}</div>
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
    const actual = this._scaledValue("entity_actual_today");
    const shape = `shape-${this.config.bar_shape || "rounded"}`;
    const fixed = this.config.gradient_fixed || this.config.bar_style === "tiered";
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
                ${day.offset === 0 && !isNaN(actual) ? b2`<div class="column-marker" style="bottom: ${this._barWidth(actual, maxValue)}%; background: ${this.config.actual_color}"></div>` : ""}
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
    const facts = [
      ["entity_actual_today", this.config.actual_label || this._localize("actual"), this.config.actual_color],
      ["entity_remaining", this.config.remaining_label || this._localize("remaining"), null]
    ];
    return facts.filter(([key]) => this._entityId(key)).map(([key, label, color]) => {
      const entity = this._entityId(key);
      const value = this._numericValue(this.hass.states[entity], this._valueAttribute(key));
      const low = key === "entity_remaining" && this.config.remaining_threshold !== null && value <= this.config.remaining_threshold;
      return b2`
        <span class="fact">
          ${color ? b2`<i style="background: ${color}"></i>` : ""}${label}
          <b style="${low ? `color: ${this.config.remaining_low_color_start}` : ""}">${isNaN(value) ? "--" : this._formatValue(value, entity)}</b>
        </span>`;
    });
  }
  // ---------- Layout "ring" ----------
  _ringSvg(percent, color, width) {
    const p3 = Math.max(0, Math.min(percent, 100));
    const radius = 50 - width / 2;
    return b2`
      <svg viewBox="0 0 100 100" aria-hidden="true">
        ${w`<circle class="ring-track" cx="50" cy="50" r="${radius}" stroke-width="${width}"></circle>`}
        ${p3 > 0 ? w`<circle class="ring-fill" cx="50" cy="50" r="${radius}" stroke-width="${width}" stroke-linecap="${this.config.bar_shape === "sharp" ? "butt" : "round"}"
          pathLength="100" stroke-dasharray="${p3} 100" style="stroke: ${color}; --animation-time: ${this.config.animation_duration}"></circle>` : ""}
      </svg>`;
  }
  // Share of today's forecast already produced: from the actual sensor, else from the remaining one.
  _todayProgress(today) {
    if (!(today > 0)) return NaN;
    if (this._entityId("entity_actual_today")) return this._scaledValue("entity_actual_today") / today * 100;
    return Math.max(0, today - this._scaledValue("entity_remaining")) / today * 100;
  }
  _dayColor(value) {
    return this.config.bar_style === "gradient" ? this.config.bar_color_end : this._getThresholdColor(value);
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
    const values = [...FORECAST_KEYS, "entity_actual_today"].flatMap((key) => [this._scaledValue(key), key === "entity_actual_today" ? NaN : this._scaledInfoAttribute(this._entityId(key))]).filter((v2) => !isNaN(v2));
    const dataMax = values.length > 0 ? Math.max(...values) : 0;
    if (this.config.scale_mode === "auto" || this.config.scale_mode === "daily" && this.config.layout !== "bars") {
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
  static styles = i`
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
  `;
};
var ENTITY_CONFIG_KEYS = [...FORECAST_KEYS, "entity_remaining", "entity_actual_today"];
var ClockPvForecastCardEditor = class extends i4 {
  static properties = { hass: {}, _config: {} };
  setConfig(config) {
    this._config = { ...config };
    if (this._manualTiers === void 0) {
      if (this._config.color_thresholds) {
        this._manualTiers = this._config.color_thresholds.map((t3) => `${t3.value}:${t3.color}`).join(", ");
      } else {
        this._manualTiers = "";
      }
    }
  }
  _valueChanged(ev) {
    if (!this._config || !this.hass) return;
    let config = { ...ev.detail.value };
    for (const key of ENTITY_CONFIG_KEYS) {
      const orig = this._config[key];
      if (orig && typeof orig === "object" && config[key] === orig.entity) config[key] = orig;
    }
    this._manualTiers = config.color_thresholds_manual || "";
    if (this._manualTiers.trim()) {
      config.color_thresholds = this._manualTiers.split(/,(?![^(]*\))/).map((s4) => {
        const parts = s4.split(":");
        if (parts.length < 2) return null;
        const v2 = parseFloat(parts[0].trim());
        const c4 = parts[1].trim();
        return isNaN(v2) ? null : { value: v2, color: c4 };
      }).filter((t3) => t3 !== null);
    } else {
      delete config.color_thresholds;
    }
    delete config.color_thresholds_manual;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config } }));
  }
  _computeLabel = (schema) => {
    const labelMap = {
      entity_today: "Today's Forecast (Required)",
      entity_tomorrow: "Tomorrow's Forecast",
      ...Object.fromEntries(Array.from({ length: 11 }, (_2, i5) => [`entity_day${i5 + 3}`, `Day ${i5 + 3} Entity`])),
      title: "Card Title (Optional)",
      value_attribute: "Value Attribute (optional, e.g. a Solcast site id)",
      value_font_size: "Value Font Size (e.g. 0.85em, 12px)",
      day_font_size: "Day Label Font Size (e.g. 1em)",
      entity_actual_today: "Actual Production Today Entity",
      actual_label: "Actual Label (Optional)",
      actual_indicator: "Actual Indicator Type",
      actual_color: "Actual Color (Hex)",
      entity_remaining: "Remaining Energy Entity",
      remaining_indicator: "Indicator Type",
      remaining_inverted: "Invert (Countdown Mode)",
      remaining_label: "Remaining Label (Optional)",
      remaining_threshold: "Low Threshold (kWh)",
      remaining_blink: "Blink if Low",
      layout: "Layout",
      scale_mode: "Scaling Mode",
      max_value: "Max Value (kWh)",
      forecast_attribute: "Info Attribute (e.g. estimate10 for solcast users)",
      show_attribute_value: "Show Attribute Value Text",
      attribute_color: "Attribute Color (Hex)",
      display_mode: "Display Mode",
      bar_style: "Bar Color Style",
      bar_type: "Bar Shape Type",
      bar_shape: "Corner Style",
      show_tooltips: "Show Tooltips",
      gradient_fixed: "Fixed Gradient (0-100%)",
      animation_duration: "Animation Duration (e.g. 1s)",
      weekday_format: "Weekday Format (short/long)",
      date_format: "Date Format",
      relative_plus_one: "Relative: Use '+1d' for tomorrow",
      bar_color_start: "Bar Color Start (Hex)",
      bar_color_end: "Bar Color End (Hex)",
      marker_color: "Marker Color (Hex)",
      remaining_color_start: "Remaining Color Start",
      remaining_color_end: "Remaining Color End",
      remaining_low_color_start: "Low Warning Color Start",
      remaining_low_color_end: "Low Warning Color End",
      color_thresholds_manual: "Color Tiers (0:red, 10:yellow)"
    };
    return labelMap[schema.name] || schema.name;
  };
  render() {
    if (!this.hass || !this._config) return b2``;
    const formData = {
      ...this._config,
      color_thresholds_manual: this._manualTiers
    };
    for (const key of ENTITY_CONFIG_KEYS) {
      const v2 = formData[key];
      if (v2 && typeof v2 === "object") formData[key] = v2.entity;
    }
    const entitiesSchema = [
      { name: "title", selector: { text: {} } },
      { name: "entity_today", selector: { entity: {} } },
      { name: "entity_tomorrow", selector: { entity: {} } },
      ...Array.from({ length: 11 }, (_2, i5) => ({ name: `entity_day${i5 + 3}`, selector: { entity: {} } })),
      { name: "value_attribute", selector: { text: {} } }
    ];
    const displaySchema = [
      {
        name: "layout",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "bars", label: "Bars (Default)" },
              { value: "columns", label: "Columns" },
              { value: "ring", label: "Ring (Today) + Outlook" }
            ]
          }
        }
      },
      { name: "max_value", selector: { number: { mode: "box", min: 1 } } },
      {
        name: "scale_mode",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "fixed", label: "Fixed (Max Value)" },
              { value: "auto", label: "Auto-Scale (Data max)" },
              { value: "daily", label: "Daily (Each bar 100%)" }
            ]
          }
        }
      },
      {
        name: "display_mode",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "weekday", label: "Weekday" },
              { value: "date", label: "Date" },
              { value: "date_weekday", label: "Date + Weekday" },
              { value: "relative", label: "Relative" }
            ]
          }
        }
      },
      {
        name: "weekday_format",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "short", label: "Short (Mon)" },
              { value: "long", label: "Long (Monday)" },
              { value: "narrow", label: "Narrow (M)" }
            ]
          }
        }
      },
      {
        name: "date_format",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "short", label: "Short (12. Jun)" },
              { value: "numeric", label: "Numeric (12.6.)" }
            ]
          }
        }
      },
      { name: "relative_plus_one", selector: { boolean: {} } },
      { name: "show_tooltips", selector: { boolean: {} } },
      { name: "animation_duration", selector: { text: {} } },
      { name: "value_font_size", selector: { text: {} } },
      { name: "day_font_size", selector: { text: {} } }
    ];
    const stylingSchema = [
      {
        name: "bar_style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "gradient", label: "Gradient" },
              { value: "solid", label: "Solid (Thresholds)" },
              { value: "tiered", label: "Tiered (Thresholds)" }
            ]
          }
        }
      },
      { name: "color_thresholds_manual", selector: { text: {} } },
      {
        name: "bar_shape",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "rounded", label: "Rounded (Soft)" },
              { value: "sharp", label: "Rectangular (Sharp)" }
            ]
          }
        }
      },
      {
        name: "bar_type",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "smooth", label: "Smooth (Default)" },
              { value: "segmented", label: "Segmented (Blocks)" },
              { value: "digital", label: "Digital (Lines)" }
            ]
          }
        }
      },
      { name: "bar_color_start", selector: { text: {} } },
      { name: "bar_color_end", selector: { text: {} } },
      { name: "gradient_fixed", selector: { boolean: {} } },
      { name: "forecast_attribute", selector: { text: {} } },
      { name: "show_attribute_value", selector: { boolean: {} } },
      { name: "attribute_color", selector: { text: {} } }
    ];
    const actualSchema = [
      { name: "entity_actual_today", selector: { entity: {} } },
      { name: "actual_label", selector: { text: {} } },
      {
        name: "actual_indicator",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "bar", label: "Bar (Row)" },
              { value: "marker", label: "Marker (Line in today's bar)" }
            ]
          }
        }
      },
      { name: "actual_color", selector: { text: {} } }
    ];
    const remainingSchema = [
      { name: "entity_remaining", selector: { entity: {} } },
      { name: "remaining_label", selector: { text: {} } },
      {
        name: "remaining_indicator",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "bar", label: "Bar (Row)" },
              { value: "marker", label: "Marker (Dot)" }
            ]
          }
        }
      },
      { name: "remaining_inverted", selector: { boolean: {} } },
      { name: "remaining_threshold", selector: { number: { mode: "box", min: 0 } } },
      { name: "remaining_blink", selector: { boolean: {} } },
      { name: "marker_color", selector: { text: {} } },
      { name: "remaining_color_start", selector: { text: {} } },
      { name: "remaining_color_end", selector: { text: {} } },
      { name: "remaining_low_color_start", selector: { text: {} } },
      { name: "remaining_low_color_end", selector: { text: {} } }
    ];
    return b2`
      <div class="editor-container">
        <div class="section">
          <div class="section-header">Forecast Entities</div>
          <ha-form
            .hass=${this.hass}
            .data=${formData}
            .schema=${entitiesSchema}
            .computeLabel=${this._computeLabel}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>

        <div class="section">
          <div class="section-header">Display Settings</div>
          <ha-form
            .hass=${this.hass}
            .data=${formData}
            .schema=${displaySchema}
            .computeLabel=${this._computeLabel}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>

        <div class="section">
          <div class="section-header">Bar Styling</div>
          <ha-form
            .hass=${this.hass}
            .data=${formData}
            .schema=${stylingSchema}
            .computeLabel=${this._computeLabel}
            @value-changed=${this._valueChanged}
          ></ha-form>
          <div class="tip">
            Format: <strong>value:color</strong> (e.g. 0:red, 10:#f1c40f)
          </div>
        </div>

        <div class="section">
          <div class="section-header">Actual Production Today</div>
          <ha-form
            .hass=${this.hass}
            .data=${formData}
            .schema=${actualSchema}
            .computeLabel=${this._computeLabel}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>

        <div class="section">
          <div class="section-header">Remaining Energy</div>
          <ha-form
            .hass=${this.hass}
            .data=${formData}
            .schema=${remainingSchema}
            .computeLabel=${this._computeLabel}
            @value-changed=${this._valueChanged}
          ></ha-form>
        </div>
      </div>

      <style>
        .editor-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .section-header {
          font-weight: bold;
          font-size: 1.1em;
          margin-bottom: 12px;
          padding-bottom: 4px;
          border-bottom: 1px solid var(--divider-color);
          color: var(--primary-color);
        }
        .section {
          background: var(--secondary-background-color);
          padding: 12px;
          border-radius: 8px;
        }
        .tip {
          margin-top: 8px;
          font-size: 0.85em;
          color: var(--secondary-text-color);
          opacity: 0.8;
          padding-left: 4px;
        }
      </style>
    `;
  }
};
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
