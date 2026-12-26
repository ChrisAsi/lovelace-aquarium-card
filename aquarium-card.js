// node_modules/@lit/reactive-element/css-tag.js
var h = globalThis, g = h.ShadowRoot && (h.ShadyCSS === void 0 || h.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, v = Symbol(), ne = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== v) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (g && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = ne.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ne.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, v), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, v), s = (e, t) => {
	if (g) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = h.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, c = g ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, 
// node_modules/@lit/reactive-element/reactive-element.js
{ is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, e = globalThis, t = e.trustedTypes, _ = t ? t.emptyScript : "", n = e.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ee = (e, t) => !l(e, t), te = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: ee
};
Symbol.metadata ??= Symbol("metadata"), e.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var x = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = te) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? te;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ee)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[y("elementProperties")] = /* @__PURE__ */ new Map(), x[y("finalized")] = /* @__PURE__ */ new Map(), n?.({ ReactiveElement: x }), (e.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var r = globalThis, re = (e) => e, S = r.trustedTypes, ie = S ? S.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, C = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, T = "?" + w, ae = `<${T}>`, E = document, D = () => E.createComment(""), O = (e) => e === null || typeof e != "object" && typeof e != "function", k = Array.isArray, oe = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, se = /-->/g, ce = />/g, j = RegExp(`>|${oe}(?:([^\\s"'>=/]+)(${oe}*=${oe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, ue = /"/g, de = /^(?:script|style|textarea|title)$/i, et = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), M = et(1), N = et(2), P = Symbol.for("lit-noChange"), F = Symbol.for("lit-nothing"), tt = /* @__PURE__ */ new WeakMap(), I = E.createTreeWalker(E, 129);
function nt(e, t) {
	if (!k(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ie === void 0 ? t : ie.createHTML(t);
}
var rt = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = se : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (de.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = ce : o === j ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? ue : le) : o === ue || o === le ? o = j : o === se || o === ce ? o = A : (o = j, i = void 0);
		let d = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + C + n.slice(l) + w + d) : n + w + (l === -2 ? t : d);
	}
	return [nt(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, L = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = rt(t, n);
		if (this.el = e.createElement(l, r), I.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = I.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(C)) {
					let t = u[o++], n = i.getAttribute(e).split(w), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? at : r[1] === "?" ? ot : r[1] === "@" ? st : B
					}), i.removeAttribute(e);
				} else e.startsWith(w) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (de.test(i.tagName)) {
					let e = i.textContent.split(w), t = e.length - 1;
					if (t > 0) {
						i.textContent = S ? S.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], D()), I.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], D());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === T) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(w, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += w.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = E.createElement("template");
		return n.innerHTML = e, n;
	}
};
function R(e, t, n = e, r) {
	if (t === P) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = O(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = R(e, i._$AS(e, t.values), i, r)), t;
}
var it = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? E).importNode(t, !0);
		I.currentNode = r;
		let i = I.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new z(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ct(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = I.nextNode(), a++);
		}
		return I.currentNode = E, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, z = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = F, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = R(this, e, t), O(e) ? e === F || e == null || e === "" ? (this._$AH !== F && this._$AR(), this._$AH = F) : e !== this._$AH && e !== P && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ((e) => k(e) || typeof e?.[Symbol.iterator] == "function")(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== F && O(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = L.createElement(nt(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new it(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = tt.get(e.strings);
		return t === void 0 && tt.set(e.strings, t = new L(e)), t;
	}
	k(t) {
		k(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(D()), this.O(D()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = re(e).nextSibling;
			re(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, B = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = F, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = F;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = R(this, e, t, 0), (a = !O(e) || e !== this._$AH && e !== P) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = R(this, r[n + o], t, o)) === P && (s = this._$AH[o]), a ||= !O(s) || s !== this._$AH[o], s === F ? e = F : e !== F && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === F ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, at = class extends B {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === F ? void 0 : e;
	}
}, ot = class extends B {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== F);
	}
}, st = class extends B {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = R(this, e, t, 0) ?? F) === P) return;
		let n = this._$AH, r = e === F && n !== F || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== F && (n === F || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ct = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		R(this, e);
	}
};
(0, r.litHtmlPolyfillSupport)?.(L, z), (r.litHtmlVersions ??= []).push("3.3.3");
var lt = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new z(t.insertBefore(D(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// node_modules/lit-element/lit-element.js
ut = globalThis, V = class extends x {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = lt(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return P;
	}
};
V._$litElement$ = !0, V.finalized = !0, ut.litElementHydrateSupport?.({ LitElement: V }), (0, ut.litElementPolyfillSupport)?.({ LitElement: V }), (ut.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var dt = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, 
// node_modules/@lit/reactive-element/decorators/property.js
en = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: ee
}, tn = (e = en, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function nn(e) {
	return (t, n) => typeof n == "object" ? tn(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function H(e) {
	return nn({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/decorate.js
function U(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/aquarium-card.ts
var W = {
	light: "Light",
	filter: "Filter",
	co2: "CO₂",
	heater: "Heater",
	air_pump: "Air Pump",
	powerhead: "Powerhead",
	wavemaker: "Wavemaker",
	uv_sterilizer: "UV Sterilizer",
	protein_skimmer: "Protein Skimmer",
	chiller: "Chiller"
}, rn = Object.keys(W), an = {
	light: [
		{
			value: "led_bar",
			label: "LED Bar",
			top: !0
		},
		{
			value: "clip_on",
			label: "Clip-on Light",
			top: !0
		},
		{
			value: "pendant",
			label: "Pendant Light",
			top: !0
		}
	],
	filter: [
		{
			value: "hang_on_back",
			label: "Hang-on-back",
			top: !0
		},
		{
			value: "canister",
			label: "Canister Spray Nozzle"
		},
		{
			value: "sponge",
			label: "Sponge"
		}
	],
	co2: [
		{
			value: "ceramic_diffuser",
			label: "Ceramic Diffuser"
		},
		{
			value: "glass_diffuser",
			label: "Glass Diffuser"
		},
		{
			value: "reactor",
			label: "Internal Reactor"
		}
	],
	heater: [
		{
			value: "glass",
			label: "Glass Heater"
		},
		{
			value: "titanium",
			label: "Titanium Heater"
		},
		{
			value: "guarded",
			label: "Guarded Heater"
		}
	],
	air_pump: [
		{
			value: "air_stone",
			label: "Diaphragm Pump & Air Stone"
		},
		{
			value: "bubble_bar",
			label: "Dual-outlet Pump & Bubble Bar"
		},
		{
			value: "ring",
			label: "Linear Pump & Bubble Ring"
		}
	],
	powerhead: [
		{
			value: "submersible",
			label: "Submersible Pump"
		},
		{
			value: "directional",
			label: "Directional Powerhead"
		},
		{
			value: "venturi",
			label: "Venturi Powerhead"
		}
	],
	wavemaker: [
		{
			value: "propeller",
			label: "Propeller"
		},
		{
			value: "gyre",
			label: "Crossflow Gyre"
		},
		{
			value: "compact",
			label: "Compact Propeller"
		}
	],
	uv_sterilizer: [
		{
			value: "internal",
			label: "Internal UV"
		},
		{
			value: "inline",
			label: "Inline UV"
		},
		{
			value: "hang_on",
			label: "Hang-on UV",
			top: !0
		}
	],
	protein_skimmer: [
		{
			value: "hang_on_back",
			label: "Hang-on-back",
			top: !0
		},
		{
			value: "internal",
			label: "Internal Skimmer",
			top: !0
		},
		{
			value: "nano",
			label: "Nano Skimmer",
			top: !0
		}
	],
	chiller: [
		{
			value: "compressor",
			label: "Compressor Chiller"
		},
		{
			value: "thermoelectric",
			label: "Thermoelectric Chiller"
		},
		{
			value: "cooling_fan",
			label: "Cooling Fan",
			top: !0
		}
	]
}, on = (e) => {
	let t = an[e.type];
	return t.find((t) => t.value === e.style) ?? t[0];
}, sn = [
	"top_left",
	"top_center",
	"top_right",
	"middle_left",
	"middle_center",
	"middle_right",
	"bottom_left",
	"bottom_center",
	"bottom_right"
], cn = (e) => {
	let t = new Intl.DateTimeFormat("en-US", {
		timeZone: e,
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(/* @__PURE__ */ new Date()), n = (e) => t.find((t) => t.type === e)?.value ?? "";
	return `${n("year")}-${n("month")}-${n("day")}`;
}, ln = (e) => {
	let t = /^(\d{4})-(\d{2})-(\d{2})(?:\s|$)/.exec(e);
	if (!t) return;
	let n = /* @__PURE__ */ new Date(`${t[1]}-${t[2]}-${t[3]}T00:00:00Z`);
	return !Number.isNaN(n.getTime()) && n.toISOString().slice(0, 10) === `${t[1]}-${t[2]}-${t[3]}` ? n.getTime() / 864e5 : void 0;
}, un = (e) => e.entity?.startsWith("binary_sensor.") && (!e.control_type || e.control_type === "allow") ? "view" : e.control_type ?? "allow", dn = {
	light: "mdi:lightbulb",
	filter: "mdi:air-filter",
	co2: "mdi:chart-bubble",
	heater: "mdi:thermometer",
	air_pump: "mdi:air-purifier",
	powerhead: "mdi:fan",
	wavemaker: "mdi:waves",
	uv_sterilizer: "mdi:creation",
	protein_skimmer: "mdi:filter-variant",
	chiller: "mdi:snowflake"
}, er = [
	{
		value: "none",
		label: "None"
	},
	{
		value: "vallisneria",
		label: "Vallisneria (ribbon leaves)"
	},
	{
		value: "rotala",
		label: "Rotala (paired round leaves)"
	},
	{
		value: "limnophila",
		label: "Limnophila (feathery stems)"
	},
	{
		value: "amazon_sword",
		label: "Amazon Sword (broad rosette)"
	},
	{
		value: "hygrophila",
		label: "Hygrophila (opposite oval leaves)"
	}
], tr = [
	{
		value: "none",
		label: "None"
	},
	{
		value: "cryptocoryne_wendtii",
		label: "Cryptocoryne wendtii (wavy rosette)"
	},
	{
		value: "anubias_nana",
		label: "Anubias nana (thick oval leaves)"
	},
	{
		value: "java_fern",
		label: "Java Fern (pinnate fronds)"
	},
	{
		value: "bucephalandra",
		label: "Bucephalandra (small wavy leaves)"
	},
	{
		value: "staurogyne_repens",
		label: "Staurogyne repens (compact bush)"
	}
], nr = [
	{
		value: "none",
		label: "None"
	},
	{
		value: "dwarf_hairgrass",
		label: "Dwarf Hairgrass (fine blades)"
	},
	{
		value: "helanthium_tenellum",
		label: "Helanthium tenellum (short swords)"
	},
	{
		value: "marsilea_hirsuta",
		label: "Marsilea hirsuta (clover leaves)"
	},
	{
		value: "glossostigma",
		label: "Glossostigma (paired round leaves)"
	},
	{
		value: "pogostemon_helferi",
		label: "Pogostemon helferi (star rosettes)"
	}
], rr = [
	{
		value: "none",
		label: "None"
	},
	{
		value: "monte_carlo",
		label: "Monte Carlo (round runner leaves)"
	},
	{
		value: "hc_cuba",
		label: "HC Cuba (tiny dense leaves)"
	},
	{
		value: "java_moss",
		label: "Java Moss (branching moss)"
	},
	{
		value: "riccia_fluitans",
		label: "Riccia fluitans (forked thalli)"
	},
	{
		value: "fissidens_fontanus",
		label: "Fissidens fontanus (feather moss)"
	}
], ir = [
	{
		value: "none",
		label: "None"
	},
	{
		value: "seiryu",
		label: "Seiryu Stone (jagged, veined limestone)"
	},
	{
		value: "dragon",
		label: "Dragon Stone (eroded, pitted ridges)"
	},
	{
		value: "lava",
		label: "Lava Rock (porous volcanic stone)"
	},
	{
		value: "slate",
		label: "Slate (layered, flat shards)"
	},
	{
		value: "river",
		label: "River Stones (smooth, rounded pebbles)"
	}
], ar = [
	{
		value: "none",
		label: "None"
	},
	{
		value: "spider",
		label: "Spider Wood (radiating roots)"
	},
	{
		value: "manzanita",
		label: "Manzanita (branching hardwood)"
	},
	{
		value: "mopani",
		label: "Mopani (heavy, twisted trunk)"
	},
	{
		value: "malaysian",
		label: "Malaysian Driftwood (sinuous roots)"
	},
	{
		value: "cholla",
		label: "Cholla Wood (hollow cactus skeleton)"
	}
], or = [
	"#e6a354",
	"#65b9a2",
	"#e17f5f",
	"#d8c65c",
	"#8a9bda",
	"#ef91a8"
], G = {
	betta: {
		label: "Betta",
		color: "#d24f62",
		scale: .8,
		depth: 145,
		motion: "swim"
	},
	tetra: {
		label: "Tetra",
		color: "#58c4d5",
		scale: .48,
		depth: 175,
		motion: "swim"
	},
	guppy: {
		label: "Guppy",
		color: "#ec9256",
		scale: .55,
		depth: 140,
		motion: "swim"
	},
	molly: {
		label: "Molly",
		color: "#40434a",
		scale: .72,
		depth: 155,
		motion: "swim"
	},
	barb: {
		label: "Barb",
		color: "#e6b964",
		scale: .65,
		depth: 180,
		motion: "swim"
	},
	platy: {
		label: "Platy",
		color: "#ec8a49",
		scale: .62,
		depth: 165,
		motion: "swim"
	},
	corydoras: {
		label: "Corydoras Catfish",
		color: "#c2af91",
		scale: .62,
		depth: 292,
		motion: "bottom"
	},
	angelfish: {
		label: "Angel Fish",
		color: "#c7c9bd",
		scale: .95,
		depth: 185,
		motion: "swim"
	},
	goldfish: {
		label: "Gold Fish",
		color: "#f2a13c",
		scale: 1.05,
		depth: 190,
		motion: "swim"
	},
	dwarf_gourami: {
		label: "Dwarf Gourami",
		color: "#e27f62",
		scale: .73,
		depth: 150,
		motion: "swim"
	},
	discus: {
		label: "Discus",
		color: "#df8a68",
		scale: 1.08,
		depth: 180,
		motion: "swim"
	},
	shrimp: {
		label: "Shrimp",
		color: "#d84e4e",
		scale: .55,
		depth: 298,
		motion: "bottom"
	},
	clown_loach: {
		label: "Clown Loach",
		color: "#eb9b49",
		scale: .94,
		depth: 285,
		motion: "bottom"
	},
	kuhli_loach: {
		label: "Kuhli Loach",
		color: "#d89b6e",
		scale: .8,
		depth: 295,
		motion: "bottom"
	},
	tiger_loach: {
		label: "Tiger Loach",
		color: "#cbb17c",
		scale: .88,
		depth: 290,
		motion: "bottom"
	},
	nerite_snail: {
		label: "Nerite Snail",
		color: "#d6b36a",
		scale: .5,
		depth: 298,
		motion: "crawl"
	},
	mystery_snail: {
		label: "Mystery Snail",
		color: "#e3bd5a",
		scale: .72,
		depth: 298,
		motion: "crawl"
	},
	assassin_snail: {
		label: "Assassin Snail",
		color: "#d1ae6d",
		scale: .5,
		depth: 298,
		motion: "crawl"
	},
	electric_yellow_cichlid: {
		label: "Electric Yellow Cichlid",
		color: "#f6d925",
		scale: .82,
		depth: 215,
		motion: "swim"
	},
	convict_cichlid: {
		label: "Convict Cichlid",
		color: "#a3b8c2",
		scale: .9,
		depth: 220,
		motion: "swim"
	},
	peacock_cichlid: {
		label: "Peacock Cichlid",
		color: "#247ad5",
		scale: .94,
		depth: 215,
		motion: "swim"
	},
	flowerhorn_cichlid: {
		label: "Flowerhorn Cichlid",
		color: "#e04e59",
		scale: 1.18,
		depth: 190,
		motion: "swim"
	},
	demasoni_cichlid: {
		label: "Demasoni Cichlid",
		color: "#63c7f1",
		scale: .72,
		depth: 230,
		motion: "swim"
	}
}, sr = [
	"#d84e4e",
	"#ed7a42",
	"#d84e83",
	"#bb5540"
], cr = "#867761", lr = [
	{
		value: "gravel",
		label: "Gravel",
		particle: "round",
		spacing: 13,
		size: 8,
		rows: 4
	},
	{
		value: "fine_gravel",
		label: "Fine Gravel",
		particle: "round",
		spacing: 8,
		size: 5.5,
		rows: 5
	},
	{
		value: "pea_gravel",
		label: "Pea Gravel",
		particle: "round",
		spacing: 18,
		size: 11,
		rows: 3
	},
	{
		value: "black_gravel",
		label: "Black Aquarium Gravel",
		particle: "angular",
		spacing: 12,
		size: 8,
		rows: 4
	},
	{
		value: "river_pebbles",
		label: "Small River Pebbles",
		particle: "round",
		spacing: 23,
		size: 16,
		rows: 3
	},
	{
		value: "coarse_sand",
		label: "Coarse Sand",
		particle: "angular",
		spacing: 7,
		size: 4.5,
		rows: 5
	},
	{
		value: "fine_sand",
		label: "Fine Sand",
		particle: "sand",
		spacing: 4,
		size: 3.8,
		rows: 6
	},
	{
		value: "aragonite_sand",
		label: "Aragonite Sand",
		particle: "shell",
		spacing: 8,
		size: 6.5,
		rows: 4
	},
	{
		value: "active_aquasoil",
		label: "Active Aquasoil",
		particle: "soil",
		spacing: 9,
		size: 7,
		rows: 4
	},
	{
		value: "clay_gravel",
		label: "Clay-Based Gravel",
		particle: "porous",
		spacing: 13,
		size: 9,
		rows: 4
	}
];
function K(e, t, n) {
	return Number.isFinite(e) ? Math.min(n, Math.max(1, Math.floor(e))) : t;
}
function q(e, t, n, r, i) {
	let a = (e) => {
		if (e <= 181) return 307 + (e - 68) * 7 / 113;
		let t = (212 - Math.sqrt(212 ** 2 - 240 * (e - 181))) / 120;
		return 314 + 12 * t + 51 * t ** 2;
	}, o = 333;
	if (e === "bowl" && 443.5 - r < 377) {
		let e = (Math.sqrt(144 + 204 * (443.5 - r - 314)) - 12) / 102;
		o = 181 + 212 * e - 60 * e ** 2;
	}
	let s = Math.max(68 + i, Math.min(o - i, n)), c = e === "bowl" ? a(s + i) : e === "square" ? 310 : 247, l = e === "bowl" ? 887 - c : e === "square" ? 577 : 640;
	return {
		x: Math.max(c + r, Math.min(l - r, t)),
		y: s
	};
}
function ur(e) {
	return lr.some(({ value: t }) => t === e.substrate_type) ? e.substrate_type : "gravel";
}
function dr(e) {
	return e.substrate_color ?? cr;
}
function J(e, t, n, r, i, a, o = "lanceolate") {
	return N`<path class=${a} d=${o === "rounded" ? `M0 0C${r * 1.65} -${n * .2} ${r * 1.25} -${n * .82} 0 -${n}C-${r * 1.25} -${n * .82} -${r * 1.65} -${n * .2} 0 0Z` : o === "ribbon" ? `M0 0C${r} -${n * .28} ${r * .55} -${n * .76} 1 -${n}C-${r * .8} -${n * .7} -${r * .5} -${n * .25} 0 0Z` : o === "wavy" ? `M0 0C${r * 1.3} -${n * .16} ${r * .35} -${n * .3} ${r} -${n * .43}C${r * 1.65} -${n * .58} ${r * .35} -${n * .76} 0 -${n}C-${r * .8} -${n * .78} -${r * .3} -${n * .65} -${r} -${n * .5}C-${r * 1.5} -${n * .32} -${r * .25} -${n * .16} 0 0Z` : `M0 0Q${r} -${n * .34} 0 -${n}Q-${r} -${n * .34} 0 0Z`} transform="translate(${e} ${t}) rotate(${i})"/>`;
}
function Y(e, t, n, r) {
	return N`<path class="plant-vein" d="M0 0Q-1 -${n * .48} 0 -${n}" transform="translate(${e} ${t}) rotate(${r})"/>`;
}
function ei(e, t, n, r) {
	return N`<path class="petiole" d="M${e} ${t}Q${(e + n) / 2} ${t - 5} ${n} ${r}"/>`;
}
function X(e, t) {
	return Math.sin(e * 12.9898 + t * 78.233) * .5 + .5;
}
function Z(e, t, n, r, i, a, o, s = "wood-limb") {
	let c = n - e, l = r - t, u = Math.hypot(c, l) || 1, d = -l / u, f = c / u, p = (e + n) / 2 + d * o, m = (t + r) / 2 + f * o;
	return N`<g>
    <path class=${s} d="M${e + d * i / 2} ${t + f * i / 2}Q${p + d * a / 2} ${m + f * a / 2} ${n + d * a / 2} ${r + f * a / 2}L${n - d * a / 2} ${r - f * a / 2}Q${p - d * a / 2} ${m - f * a / 2} ${e - d * i / 2} ${t - f * i / 2}Z"/>
    <path class="wood-ridge" d="M${e + d * i * .18} ${t + f * i * .18}Q${p + d * a * .12} ${m + f * a * .12} ${n + d * a * .12} ${r + f * a * .12}"/>
  </g>`;
}
var Q = class extends V {
	constructor(...e) {
		super(...e), this.fishColors = [], this.shrimpColors = [], this.cardWidth = 0, this.cardHeight = 0, this.maintenanceError = !1, this.maintenanceSaving = !1;
	}
	static getStubConfig() {
		return {
			name: "Planted aquarium",
			show_title: !0,
			controls_position: "auto",
			equipment: [],
			livestock: []
		};
	}
	static getConfigElement() {
		return document.createElement("planted-aquarium-card-editor");
	}
	static {
		this.styles = o`
    :host {
      display: block;
      height: 100%;
      min-height: 0;
      min-width: 0;
      color: var(--primary-text-color, #173b37);
      container-type: inline-size;
      --water-top: #b7e5d7;
      --water-bottom: #3e8b79;
      --leaf: #397c55;
      --leaf-light: #76a96a;
      --sand: #d3bb88;
      --control-off: #e7e9dc;
      font-family: var(--primary-font-family, "Trebuchet MS", sans-serif);
    }
    ha-card {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--divider-color, #66766e) 35%, transparent);
      border-radius: 12px;
      background: var(--ha-card-background, var(--card-background-color, #f3f5ed));
      color: var(--primary-text-color, #173b37);
      box-shadow: 0 12px 32px rgb(22 53 44 / 10%);
    }
    .header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 18px 22px 4px; }
    h2 { margin: 0; font-size: 1.15rem; font-weight: 650; }
    .subtitle { color: var(--secondary-text-color, #61746d); font-size: .78rem; }
    .maintenance { display: flex; flex: 0 0 auto; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 22px; color: var(--secondary-text-color, #61746d); font-size: .8rem; }
    .maintenance button { display: grid; flex: 0 0 36px; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--primary-color, #29776a); cursor: pointer; }
    .maintenance button:disabled { opacity: .45; cursor: default; }
    .maintenance button:focus-visible { outline: 2px solid var(--primary-color, #29776a); }
    .scene { display: flex; flex: 1 1 auto; align-items: center; justify-content: center; min-height: 0; padding: 4px 12px 0; }
    .scene svg[role="button"] { cursor: pointer; }
    .scene svg[role="button"]:focus-visible { outline: 2px solid var(--primary-color, #29776a); outline-offset: -2px; }
    svg { display: block; width: 100%; height: auto; max-height: 100%; object-fit: contain; overflow: visible; }
    .equipment-hidden { display: none; }
    .equipment-top, .equipment-interior { transition: opacity .25s ease, filter .25s ease; }
    .equipment-top:not([data-state="on"]), .equipment-interior:not([data-state="on"]) { opacity: .6; filter: saturate(.55); }
    .equipment-activity { opacity: 0; transition: opacity .25s ease; pointer-events: none; }
    [data-state="on"] > .equipment-activity { opacity: 1; }
    [data-state="on"] .activity-bubble { animation: equipment-bubble 2.2s ease-out infinite; }
    [data-state="on"] .activity-bubble:nth-child(2) { animation-delay: -.75s; }
    [data-state="on"] .activity-bubble:nth-child(3) { animation-delay: -1.5s; }
    [data-state="on"] .activity-flow { animation: equipment-flow .9s linear infinite; }
    [data-state="on"] .activity-glow { animation: equipment-glow 2s ease-in-out infinite alternate; }
    [data-state="on"] .activity-rotor { transform-box: fill-box; transform-origin: center; animation: equipment-spin 1.4s linear infinite; }
    .tank-outline { fill: rgb(223 247 238 / 30%); stroke: #547e75; stroke-width: 3; }
    .water { fill: url(#water); opacity: .9; }
    .light-off .water, .light-off .tank-interior { filter: brightness(.38) saturate(.8); }
    .waterline { fill: none; stroke: #f0fff2; stroke-width: 2; opacity: .75; }
    .glass-glint { fill: none; stroke: #fff; stroke-width: 5; stroke-linecap: round; opacity: .52; }
    .substrate-shadow { opacity: .38; }
    .gravel { stroke: #645646; stroke-width: 1.2; }
    .plant-back { fill: #397c55; stroke: #285d43; stroke-width: 1.5; stroke-linejoin: round; }
    .plant-mid { fill: #63965d; stroke: #416f49; stroke-width: 1.35; stroke-linejoin: round; }
    .plant-foreground { fill: #78a65e; stroke: #456f42; stroke-width: 1.15; stroke-linejoin: round; }
    .plant-carpet { fill: #4d8956; stroke: #316a43; stroke-width: 1; stroke-linejoin: round; }
    .plant-vein { fill: none; stroke: #b7cf82; stroke-width: 1.4; stroke-linecap: round; opacity: .88; }
    .stem, .petiole, .runner, .rhizome, .fern-rib { fill: none; stroke: #477b4e; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .rhizome { stroke-width: 5; }
    .runner { stroke-width: 1.8; }
    .fern-rib { stroke-width: 2.2; }
    .rotala-leaves { fill: #65a765; stroke: #285d43; stroke-width: 1.2; stroke-linejoin: round; }
    .rotala-tip-leaf { fill: #83b56b; stroke: #315f42; stroke-width: 1.2; stroke-linejoin: round; }
    .limnophila-rachis { fill: none; stroke: #416f49; stroke-width: 1.5; stroke-linecap: round; }
    .java-fern-fronds { fill: #568e52; stroke: #315f42; stroke-width: 1.4; stroke-linejoin: round; }
    .sword-leaf { fill: #3e8055; stroke: #285d43; stroke-width: 1.4; stroke-linejoin: round; }
    .sword-secondary-vein { fill: none; stroke: #8eb873; stroke-width: 1; opacity: .8; }
    .limnophila-leaves { fill: #72a968; stroke: #416f49; stroke-width: 1; stroke-linejoin: round; }
    .hygrophila-leaves { fill: #57945c; stroke: #285d43; stroke-width: 1.2; stroke-linejoin: round; }
    .anubias-leaves { fill: #397c55; stroke: #285d43; stroke-width: 1.5; stroke-linejoin: round; }
    .buce-leaves { fill: #63965d; stroke: #416f49; stroke-width: 1.2; stroke-linejoin: round; }
    .fern-leaflets { fill: #5f9955; stroke: #376a46; stroke-width: 1.2; stroke-linejoin: round; }
    .grass-blades { fill: none; stroke: #5b9657; stroke-width: 2; stroke-linecap: round; }
    .staurogyne-leaves { fill: #6a9d59; stroke: #3d7148; stroke-width: 1; stroke-linejoin: round; }
    .marsilea-leaves { fill: #79a85c; stroke: #456f42; stroke-width: 1.1; stroke-linejoin: round; }
    .glosso-leaves { fill: #7ba964; stroke: #456f42; stroke-width: 1; stroke-linejoin: round; }
    .pogostemon-rosette { fill: #69a15a; stroke: #3e7044; stroke-width: 1.1; stroke-linejoin: round; }
    .monte-carlo-leaves { fill: #71a65e; stroke: #3e7044; stroke-width: 1; stroke-linejoin: round; }
    .hc-cuba-leaves { fill: #82ad68; stroke: #4c7849; stroke-width: .8; stroke-linejoin: round; }
    .moss-branches { fill: none; stroke: #4b8952; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    .riccia-thallus { fill: none; stroke: #78a95d; stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
    .fissidens-fronds { fill: none; stroke: #559253; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .stem { fill: none; stroke: #6a9857; stroke-width: 3; }
    .hardscape-rock { stroke: #4c514e; stroke-width: 2; stroke-linejoin: round; }
    .seiryu-rock { fill: #777f7b; }
    .seiryu-face { fill: #929a95; stroke: #626b67; stroke-width: 1.2; stroke-linejoin: round; }
    .seiryu-glint { fill: #c1c6be; opacity: .78; }
    .dragon-rock { fill: #aa8b64; stroke: #6a5946; stroke-width: 2; stroke-linejoin: round; }
    .dragon-face { fill: #c3a77d; opacity: .82; }
    .dragon-pit { fill: #77644d; stroke: #c2a780; stroke-width: 1.4; }
    .lava-rock { fill: #4c504d; stroke: #2a302d; stroke-width: 2; stroke-linejoin: round; }
    .lava-pore { fill: #272d2a; stroke: #676d68; stroke-width: 1; }
    .slate-rock { fill: #656f70; stroke: #394548; stroke-width: 2; stroke-linejoin: round; }
    .slate-face { fill: #7d8988; stroke: #485253; stroke-width: 1.2; stroke-linejoin: round; }
    .river-rock { fill: #85877c; stroke: #555b54; stroke-width: 2; }
    .river-highlight { fill: none; stroke: #c0bba9; stroke-width: 2.8; stroke-linecap: round; opacity: .82; }
    .wood-mass { fill: #8d6240; stroke: #523a2a; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
    .wood-limb { fill: #805a3b; stroke: #4e3727; stroke-width: 2; stroke-linejoin: round; }
    .wood-ridge { fill: none; stroke: #ba8c5e; stroke-width: 1.7; stroke-linecap: round; opacity: .76; }
    .wood-branch { fill: none; stroke: #775137; stroke-width: 8; stroke-linecap: round; stroke-linejoin: round; }
    .wood-highlight { fill: none; stroke: #ba8a5c; stroke-width: 2; stroke-linecap: round; opacity: .76; }
    .mopani-wood { fill: #73503a; stroke: #453126; stroke-width: 3; stroke-linejoin: round; }
    .mopani-limb { fill: #73503a; stroke: #453126; stroke-width: 2; stroke-linejoin: round; }
    .cholla-wood { fill: #a47d55; stroke: #634a34; stroke-width: 2; stroke-linejoin: round; }
    .wood-hole { fill: #40352a; stroke: #c09a6b; stroke-width: 1.6; }
    .fish-school { clip-path: url(#tank-interior-clip); transform-box: view-box; transition: transform .75s ease; }
    .livestock-motion { transform-box: fill-box; transform-origin: center; animation: livestock-swim 12s ease-in-out infinite; }
    .livestock-bottom { animation-name: livestock-bottom; animation-duration: 9s; }
    .livestock-crawl { animation-name: livestock-crawl; animation-duration: 60s; animation-timing-function: linear; }
    .fish { transform-box: fill-box; transform-origin: center; animation: swim 11s ease-in-out infinite; }
    .fish-two { animation-delay: -5s; animation-duration: 13s; }
    .schooling-fish { transform-box: fill-box; transform-origin: center; animation: swim 9s ease-in-out infinite; }
    .gold-fish { transform-box: fill-box; transform-origin: center; animation: swim 12s ease-in-out infinite; }
    .fish-body { fill: #e6a354; stroke: #765538; stroke-width: 1.5; }
    .fish-body-two { fill: #88c7bb; stroke: #416d68; stroke-width: 1.5; }
    .fish-tail { fill: #cf7754; stroke: #765538; stroke-width: 1.3; transform-box: fill-box; transform-origin: 100% 50%; animation: tail-wag .65s ease-in-out infinite alternate; }
    .fish-tail-two { fill: #e1bd68; stroke: #6b6549; }
    .fish-fin { fill: #f2ca78; stroke: #765538; stroke-width: 1; }
    .fish-fin-two { fill: #c9a65a; stroke: #416d68; }
    .fish-stripe { fill: none; stroke: #fff0c8; stroke-width: 2; opacity: .8; }
    .fish-eye { fill: #182b28; stroke: #fff; stroke-width: 1; }
    .shrimp-motion { transform-box: fill-box; transform-origin: center; animation: shrimp-walk 4s ease-in-out infinite; }
    .shrimp { fill: #d84e4e; stroke: #7d3434; stroke-width: 1.5; }
    .shrimp-leg { fill: none; stroke: #7d3434; stroke-width: 1.5; stroke-linecap: round; animation: shrimp-legs .45s ease-in-out infinite alternate; }
    .shrimp-antenna { fill: none; stroke: #7d3434; stroke-width: 1; stroke-linecap: round; }
    .content { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; min-height: 0; }
    .controls { display: grid; flex: 0 0 auto; grid-template-columns: repeat(auto-fit, minmax(min(100%, 112px), 1fr)); gap: 8px; padding: 10px 18px 18px; }
    .content.controls-right { display: grid; grid-template-columns: minmax(0, 1fr) minmax(128px, .7fr); grid-template-rows: minmax(0, 1fr); align-items: stretch; gap: 0; padding: 2px 12px 12px; }
    .content.controls-right .scene { justify-content: flex-start; width: 100%; height: 100%; min-width: 0; overflow: hidden; padding: 0; }
    .content.controls-right .scene svg { width: auto; height: 100%; max-width: 100%; max-height: 100%; }
    .content.controls-right .controls { align-self: center; height: max-content; grid-template-columns: minmax(0, 1fr); align-content: center; gap: 6px; padding: 0 0 0 10px; }
    .controls.icons-only { grid-template-columns: repeat(auto-fit, minmax(min(100%, 88px), 1fr)); }
    .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 40px; box-sizing: border-box; padding: 4px 8px; }
    .content.controls-right .control.icon-only { min-height: 34px; }
    .content.controls-right .control-copy > span { display: none; }
    .content.controls-right button[role="switch"] { align-self: center; }
    .control { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; min-height: 40px; box-sizing: border-box; padding: 10px 12px; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 8px; background: var(--secondary-background-color, #fff); }
    .control-label { display: flex; align-items: center; min-width: 0; gap: 7px; }
    .control-copy { display: grid; min-width: 0; gap: 2px; }
    .control-copy > span { display: none; }
    .control-label strong { overflow: hidden; font-size: .86rem; text-overflow: ellipsis; white-space: nowrap; }
    .control-label span { color: var(--secondary-text-color, #61746d); font-size: .7rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .control ha-icon { display: block; --mdc-icon-size: 20px; color: var(--primary-color, #29776a); }
    .control.icon-only { flex-direction: row; align-items: center; justify-content: space-between; gap: 7px; width: 100%; max-width: 100%; min-height: 34px; align-self: stretch; justify-self: stretch; padding: 4px 7px; }
    .control.icon-only .control-label { display: flex; flex: 0 0 auto; justify-content: center; }
    .control.icon-only button[role="switch"] { flex-basis: 36px; width: 36px; min-width: 36px; max-width: 36px; height: 22px; min-height: 22px; max-height: 22px; }
    .control.icon-only button[role="switch"]::after { width: 16px; min-width: 16px; max-width: 16px; height: 16px; min-height: 16px; max-height: 16px; }
    .control.icon-only button[role="switch"][aria-checked="true"]::after { transform: translateX(14px); }
    .control-status { display: inline-flex; flex: 0 0 42px; align-items: center; justify-content: center; width: 42px; box-sizing: border-box; color: var(--secondary-text-color, #61746d); font-size: .85rem; }
    .control-status.unavailable { flex-basis: auto; width: auto; font-size: .72rem; }
    .control .more-info { flex: 0 0 auto; padding: 6px; border: 0; background: transparent; color: var(--primary-color, #29776a); font: inherit; font-size: .75rem; cursor: pointer; }
    .content.controls-right .control:has(.more-info) { grid-template-columns: minmax(0, 1fr) auto; }
    .control.icon-only .control-status { flex-basis: 36px; width: 36px; }
    .control.is-off .control-label, .control.is-off .control-status, .control.is-off button[role="switch"] { opacity: .48; }
    button[role="switch"] { position: relative; display: block; flex: 0 0 42px; width: 42px; min-width: 42px; max-width: 42px; height: 24px; min-height: 24px; max-height: 24px; box-sizing: border-box; padding: 0; border: 0; border-radius: 99px; appearance: none; background: var(--control-off); cursor: pointer; line-height: 0; transition: background .2s ease; }
    button[role="switch"]::after { position: absolute; top: 3px; left: 3px; width: 18px; min-width: 18px; max-width: 18px; height: 18px; min-height: 18px; max-height: 18px; box-sizing: border-box; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 22%); content: ""; transition: transform .2s ease; }
    button[role="switch"][aria-checked="true"] { background: #668f52; }
    button[role="switch"][aria-checked="true"]::after { transform: translateX(18px); }
    button[role="switch"]:focus-visible { outline: 2px solid var(--primary-color, #29776a); outline-offset: 3px; }
    button[role="switch"]:disabled { cursor: not-allowed; opacity: .48; }
    .more-controls { grid-column: 1 / -1; min-height: 38px; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 7px; background: var(--secondary-background-color, #fff); color: var(--primary-text-color, #173b37); font: inherit; cursor: pointer; }
    dialog { box-sizing: border-box; width: min(520px, calc(100vw - 32px)); max-height: min(80vh, 640px); padding: 0; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 10px; background: var(--ha-card-background, var(--card-background-color, #f3f5ed)); color: var(--primary-text-color, #173b37); box-shadow: 0 16px 48px rgb(0 0 0 / 28%); }
    dialog::backdrop { background: rgb(10 25 21 / 48%); }
    .dialog-header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 16px; border-bottom: 1px solid var(--divider-color, #d5ddd3); background: inherit; }
    .dialog-header h3 { margin: 0; font-size: 1rem; }
    .dialog-header button { min-width: 36px; min-height: 36px; border: 0; border-radius: 6px; background: transparent; color: inherit; font-size: 1.25rem; cursor: pointer; }
    .dialog-controls { display: grid; gap: 8px; max-height: calc(80vh - 70px); overflow: auto; padding: 12px; }
    .missing { grid-column: 1 / -1; margin: 0; color: var(--secondary-text-color, #61746d); font-size: .8rem; text-align: center; }
    @keyframes swim {
      0% { transform: translateX(-22px) scaleX(1); }
      44% { transform: translateX(22px) scaleX(1); }
      50% { transform: translateX(22px) scaleX(-1); }
      94% { transform: translateX(-22px) scaleX(-1); }
      100% { transform: translateX(-22px) scaleX(1); }
    }
    @keyframes livestock-swim { 0%, 100% { transform: translateX(-20px) scaleX(1); } 45% { transform: translateX(20px) scaleX(1); } 50% { transform: translateX(20px) scaleX(-1); } 95% { transform: translateX(-20px) scaleX(-1); } }
    @keyframes livestock-bottom { 0%, 100% { transform: translateX(-12px); } 50% { transform: translateX(12px); } }
    @keyframes livestock-crawl { 0%, 100% { transform: translateX(-8px); } 50% { transform: translateX(8px); } }
    @keyframes tail-wag { to { transform: rotate(12deg); } }
    @keyframes shrimp-walk { 0%, 100% { transform: translateX(-18px) translateY(1px); } 50% { transform: translateX(18px) translateY(-2px); } }
    @keyframes shrimp-legs { to { transform: translateY(2px); } }
    @keyframes equipment-bubble { 0% { transform: translateY(5px); opacity: .35; } 80% { opacity: 1; } 100% { transform: translateY(-13px); opacity: 0; } }
    @keyframes equipment-flow { to { stroke-dashoffset: -14; } }
    @keyframes equipment-glow { from { opacity: .35; } to { opacity: 1; } }
    @keyframes equipment-spin { to { transform: rotate(360deg); } }
    @container (max-width: 440px) {
      .header { padding: 16px 16px 2px; }
      .scene { padding-inline: 5px; }
      .controls { gap: 7px; padding: 8px 12px 14px; }
      .content.controls-right { grid-template-columns: minmax(0, 1fr) minmax(108px, .7fr); padding: 2px 8px 10px; }
      .content.controls-right .controls { align-self: center; height: max-content; gap: 4px; padding-left: 8px; }
      .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 36px; padding: 3px 6px; }
      .control { flex-direction: row; align-items: center; gap: 6px; padding: 6px 8px; }
      .control-label { flex: 1 1 auto; }
      .control.icon-only { flex-direction: row; align-items: center; }
      .control-copy > span { display: none; }
      button[role="switch"] { align-self: center; }
      .control.icon-only button[role="switch"] { align-self: center; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
      .equipment-activity * { animation: none !important; }
    }
  `;
	}
	setConfig(e) {
		if (!e || typeof e != "object") throw Error("Invalid aquarium card configuration");
		this.config = e, this.fishColors = this.randomColors(K(e.fish_count, 2, 5), or), this.shrimpColors = this.randomColors(K(e.shrimp_count, 1, 3), sr), this.updateMaintenanceTimer();
	}
	connectedCallback() {
		super.connectedCallback(), this.updateMaintenanceTimer();
	}
	updateMaintenanceTimer() {
		this.maintenanceTimer && clearInterval(this.maintenanceTimer), this.maintenanceTimer = this.isConnected && this.config?.show_maintenance ? setInterval(() => this.requestUpdate(), 6e4) : void 0;
	}
	firstUpdated() {
		this.resizeObserver = new ResizeObserver(([e]) => {
			this.cardWidth = e?.contentRect.width ?? 0, this.cardHeight = e?.contentRect.height ?? 0;
		}), this.resizeObserver.observe(this);
	}
	disconnectedCallback() {
		this.resizeObserver?.disconnect(), this.maintenanceTimer && clearInterval(this.maintenanceTimer), this.maintenanceTimer = void 0, super.disconnectedCallback();
	}
	async resetMaintenance() {
		let e = this.config?.maintenance_entity;
		if (e && this.hass && !this.maintenanceSaving) {
			this.maintenanceError = !1, this.maintenanceSaving = !0;
			try {
				await this.hass.callService("input_datetime", "set_datetime", {
					entity_id: e,
					date: cn(this.hass.config?.time_zone)
				});
			} catch {
				this.maintenanceError = !0;
			} finally {
				this.maintenanceSaving = !1;
			}
		}
	}
	renderMaintenance() {
		let e = this.config?.maintenance_entity, t = e ? this.hass?.states[e] : void 0, n = !!(e?.startsWith("input_datetime.") && t && t.state !== "unavailable" && t.attributes.has_date !== !1), r = n ? ln(t.state) : void 0, i = ln(cn(this.hass?.config?.time_zone)), a = r === void 0 ? void 0 : i - r, o = e ? n ? a === void 0 ? "Maintenance date not set" : a < 0 ? "Maintenance date is in the future" : `${a} ${a === 1 ? "day" : "days"} since last maintenance` : "Maintenance date unavailable" : "Select a maintenance date helper";
		return M`<div class="maintenance"><span role="status">${this.maintenanceError ? "Could not reset maintenance date" : o}</span><button type="button" title="Reset maintenance date to today" aria-label="Reset maintenance date to today" ?disabled=${!n || this.maintenanceSaving} @click=${this.resetMaintenance}><ha-icon icon="mdi:refresh"></ha-icon></button></div>`;
	}
	randomColors(e, t) {
		return Array.from({ length: e }, () => t[Math.floor(Math.random() * t.length)] ?? t[0]);
	}
	getCardSize() {
		return this.config?.controls_position === "right" ? 3 : 4;
	}
	getGridOptions() {
		let e = this.config?.controls_position === "right";
		return {
			columns: e ? 6 : 12,
			rows: e ? 4 : 6,
			min_columns: 3,
			max_columns: 12,
			min_rows: 3,
			max_rows: 8
		};
	}
	entity(e) {
		let t = this.entityId(e);
		return t ? this.hass?.states[t] : void 0;
	}
	entityId(e) {
		return this.config?.accessories?.[e]?.entity || this.config?.entities?.[e];
	}
	accessory(e) {
		return this.config?.accessories?.[e] ?? {};
	}
	controlsAreIconOnly(e) {
		if (this.config?.equipment) {
			let e = this.config.equipment.filter((e) => e.type && e.entity && e.show !== "illustration");
			return e.length > 0 && e.every((e) => e.label === "icon");
		}
		return e.length > 0 && e.every((e) => this.accessory(e).show_name === !1);
	}
	isReadOnly(e) {
		let t = this.entityId(e);
		return this.accessory(e).view_only === !0 || t?.startsWith("binary_sensor.") === !0;
	}
	async toggle(e) {
		let t = this.entityId(e), n = this.entity(e)?.state;
		if (!t || !this.hass || this.isReadOnly(e)) return;
		let r = t.split(".", 1)[0];
		(r === "switch" || r === "input_boolean" || r === "light") && await this.hass.callService(r, n === "on" ? "turn_off" : "turn_on", { entity_id: t });
	}
	renderControl(e, t = !1) {
		if (!this.entityId(e)) return F;
		let n = this.entity(e), r = n?.state === "on", i = !n || ["unknown", "unavailable"].includes(n.state), a = i ? "Unavailable" : r ? "On" : "Off", o = this.accessory(e), s = o.name?.trim() || W[e], c = t || o.show_icon !== !1, l = t || o.show_name !== !1, u = this.isReadOnly(e);
		return M`<div class="control ${l ? "" : "icon-only"} ${u ? "view-only" : ""} ${!i && !r ? "is-off" : ""}">
      <div class="control-label">
        ${c ? M`<ha-icon .icon=${o.icon || dn[e]} title=${s}></ha-icon>` : F}
        ${l ? M`<div class="control-copy"><strong>${s}</strong>${u ? F : M`<span>${n?.attributes.friendly_name ?? a}</span>`}</div>` : F}
      </div>
      ${u ? M`<span class="control-status" aria-label="${s}: ${a}">${a}</span>` : M`
        <button role="switch" aria-label="${s}: ${a}" aria-checked=${r ? "true" : "false"} ?disabled=${i}
          @click=${() => this.toggle(e)}></button>`}
    </div>`;
	}
	renderEquipmentControl(e, t = !1) {
		if (!e.type || !e.entity) return F;
		let n = this.hass?.states[e.entity], r = !n || ["unknown", "unavailable"].includes(n.state), i = n?.state === "on", a = r ? "Unavailable" : i ? "On" : "Off", o = e.name?.trim() || W[e.type], s = e.label !== "name", c = e.label !== "icon", l = un(e);
		return M`<div class="control ${c ? "" : "icon-only"} ${!r && !i ? "is-off" : ""}">
      <div class="control-label">
        ${s ? M`<ha-icon .icon=${e.icon || dn[e.type]} title=${o}></ha-icon>` : F}
        ${c ? M`<div class="control-copy"><strong>${o}</strong></div>` : F}
      </div>
      ${l === "more_info" ? M`<button class="more-info" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
			detail: { entityId: e.entity },
			bubbles: !0,
			composed: !0
		}))}>More Info</button>` : l === "view" ? M`<span class="control-status ${r ? "unavailable" : ""}" aria-label="${o}: ${a}">${a}</span>` : M`<button role="switch" aria-label="${o}: ${a}" aria-checked=${i ? "true" : "false"} ?disabled=${r}
          @click=${() => this.hass?.callService(e.entity.split(".")[0], i ? "turn_off" : "turn_on", { entity_id: e.entity })}></button>`}
    </div>`;
	}
	renderEquipmentActivity(e, t, n) {
		let r = (e) => e.map(([e, t, n]) => N`<circle class="activity-bubble" cx=${e} cy=${t} r=${n} fill="#effff7" stroke="#76b8a5" stroke-width=".7"/>`);
		switch (e) {
			case "light": return N`<g class="equipment-activity"><path class="activity-glow" d="M${(t === "clip_on" ? 13 : 0) - 12} ${(t === "led_bar" ? -3 : t === "clip_on" ? -26 : -19) + 2}l-8 12m20-12v15m12-15 8 12" fill="none" stroke="#f9e99c" stroke-width="2.5" stroke-linecap="round"/></g>`;
			case "filter": return t === "canister" ? n.endsWith("center") ? N`<g class="equipment-activity"><path d="M-18-7Q-38-13-61-13L-61 9Q-38 8-18 3Z M18-7Q38-13 61-13L61 9Q38 8 18 3Z" fill="#d5fff1" fill-opacity=".12"/><path class="activity-flow" d="M-18-5Q-39-11-60-10M-18-2Q-40-4-62-3M-18 1Q-40 3-62 4M-18 4Q-39 8-60 8M18-5Q39-11 60-10M18-2Q40-4 62-3M18 1Q40 3 62 4M18 4Q39 8 60 8" fill="none" stroke="#d5fff1" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="5 5"/></g>` : N`<g class="equipment-activity"><path d="M2-7Q26-13 55-13L55 9Q27 8 2 3Z" fill="#d5fff1" fill-opacity=".12"/><path class="activity-flow" d="M2-5Q24-11 54-10M2-2Q27-4 56-3M2 1Q27 3 56 4M2 4Q24 8 54 8" fill="none" stroke="#d5fff1" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="5 5"/></g>` : t === "hang_on_back" ? N`<g class="equipment-activity"><path class="activity-flow" d="M9 40v10m7-10v10m7-10v10" fill="none" stroke="#effff7" stroke-width="2" stroke-dasharray="3 4"/></g>` : N`<g class="equipment-activity">${r([
				[
					-5,
					-27,
					2.5
				],
				[
					2,
					-33,
					3
				],
				[
					7,
					-25,
					2
				]
			])}</g>`;
			case "co2": return N`<g class="equipment-activity">${r([
				[
					-7,
					-4,
					2.5
				],
				[
					5,
					-14,
					3
				],
				[
					-3,
					-23,
					2
				]
			])}</g>`;
			case "heater": return N`<g class="equipment-activity"><path class="activity-glow" d="M-13 13q-4-5 0-10t0-10M13 13q4-5 0-10t0-10" fill="none" stroke="#ffb36b" stroke-width="2.5" stroke-linecap="round"/><circle class="activity-glow" cx="0" cy="-23" r="3" fill="#ffb36b"/></g>`;
			case "air_pump": return N`<g class="equipment-activity">${r([
				[
					-10,
					8,
					3
				],
				[
					2,
					-4,
					3.5
				],
				[
					10,
					-16,
					2.5
				]
			])}</g>`;
			case "powerhead":
			case "wavemaker": return N`<g class="equipment-activity"><path class="activity-flow" d="M31-9h13M31 0h17M31 9h13" fill="none" stroke="#e9fff7" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"/></g>`;
			case "uv_sterilizer": return t === "hang_on" ? N`<g class="equipment-activity"><rect class="activity-glow" x="-5" y="4" width="10" height="39" rx="4" fill="#d5e5ff"/></g>` : t === "inline" ? N`<g class="equipment-activity"><rect class="activity-glow" x="-12" y="-4" width="24" height="8" rx="3" fill="#d5e5ff"/></g>` : N`<g class="equipment-activity"><rect class="activity-glow" x="-3" y="-18" width="6" height="36" rx="3" fill="#d5e5ff"/></g>`;
			case "protein_skimmer": return N`<g class="equipment-activity">${r([
				[
					-5,
					23,
					2.5
				],
				[
					5,
					37,
					3
				],
				[
					-2,
					51,
					2
				]
			])}</g>`;
			case "chiller": return t === "cooling_fan" ? N`<g class="equipment-activity"><g transform="translate(-12 -7)"><path class="activity-rotor" d="M-6 0h12M0-6v12M-4-4l8 8m0-8-8 8" stroke="#effff7" stroke-width="2"/></g><g transform="translate(12 -7)"><path class="activity-rotor" d="M-6 0h12M0-6v12M-4-4l8 8m0-8-8 8" stroke="#effff7" stroke-width="2"/></g></g>` : N`<g class="equipment-activity"><path class="activity-glow" d="M-9-13l18 26m0-26L-9 13M0-15v30m-12-15h24" fill="none" stroke="#d7f6ff" stroke-width="2"/></g>`;
		}
	}
	renderEquipmentIllustrations(e, t, n) {
		return e.filter((e) => e.type && e.show !== "control").map((e) => {
			let r = e.type, i = on(e);
			if (!!i.top != (n === "rim")) return F;
			let a = e.position ?? "middle_center", [o, s] = a.split("_"), c = e.entity ? this.hass?.states[e.entity]?.state === "on" ? "on" : this.hass?.states[e.entity]?.state === "off" ? "off" : "unavailable" : "on", l = c === "on", [u, d] = {
				light: [-12, 6],
				filter: [-39, 28],
				co2: [-31, 30],
				heater: [-30, 30],
				air_pump: [-22, 30],
				powerhead: [-19, 19],
				wavemaker: [-19, 19],
				uv_sterilizer: [-30, 30],
				protein_skimmer: [-30, 27],
				chiller: [-21, 21]
			}[r], f = r === "filter" && i.value === "canister" ? 112 : o === "top" ? 108 - u : o === "bottom" ? 294 - d : (402 - u - d) / 2, p = (t === "rectangle" ? 292 : t === "square" || i.top ? 352 : o === "bottom" ? 394 : o === "middle" ? 369 : 352) + (r === "light" && i.value === "led_bar" ? 16 : 0), m = s === "left" ? p : s === "right" ? 887 - p : 443.5;
			if (i.top) {
				let e = l ? "#f4e99c" : "#8c9990", t = r === "light" ? i.value === "clip_on" ? N`<path d="M-24 0v-21q0-12 15-12H9" fill="none" stroke="#344e46" stroke-width="5"/><path d="M-5-38h35l-5 12H0z" fill="#344e46"/><path d="M1-27h24" stroke=${e} stroke-width="4"/>` : i.value === "pendant" ? N`<path d="M0-57v20" stroke="#465e55" stroke-width="2"/><path d="M-12-37h24l12 16h-48z" fill="#344e46"/><path d="M-18-20h36" stroke=${e} stroke-width="5"/>` : N`<path d="M-48 0v-7h96V0" fill="none" stroke="#536f64" stroke-width="4"/><rect x="-45" y="-15" width="90" height="10" rx="4" fill="#344e46"/><path d="M-39-5h78" stroke=${e} stroke-width="4"/>` : r === "filter" ? N`<rect x="-26" y="-12" width="52" height="27" rx="4" fill="#536f64" stroke="#344e46" stroke-width="2"/><path d="M-19-12v-5h38v5M-15 14v62h8V14M7 14v26h19" fill="none" stroke="#344e46" stroke-width="4"/>` : r === "protein_skimmer" ? i.value === "nano" ? N`<rect x="-11" y="-8" width="22" height="70" rx="6" fill="#86a99c" stroke="#344e46" stroke-width="2"/><rect x="-14" y="-19" width="28" height="13" rx="3" fill="#536f64" stroke="#344e46"/>` : i.value === "internal" ? N`<path d="M-8-12h16v10l13 64h-42L-8-2z" fill="#91b8a8" stroke="#344e46" stroke-width="2"/><rect x="-15" y="-24" width="30" height="14" rx="3" fill="#536f64"/>` : N`<rect x="-19" y="-11" width="38" height="73" rx="6" fill="#87a99b" stroke="#344e46" stroke-width="2"/><rect x="-14" y="-24" width="28" height="14" rx="3" fill="#536f64" stroke="#344e46"/><path d="M19 3h12v45H19" fill="none" stroke="#536f64" stroke-width="4"/>` : r === "uv_sterilizer" ? N`<rect x="-15" y="-9" width="30" height="69" rx="8" fill="#536a70" stroke="#344e58" stroke-width="2"/><path d="M-7-9v-7h14v7M-6 2h12v43H-6z" fill="#b4e6d5" stroke="#344e58"/>` : N`<path d="M-26 0v-12h52V0" fill="#536f64" stroke="#344e46" stroke-width="3"/><circle cx="-12" cy="-7" r="9" fill="#a8c6b5" stroke="#344e46"/><circle cx="12" cy="-7" r="9" fill="#a8c6b5" stroke="#344e46"/><path d="M-12-14v14m-7-7h14M12-14v14m-7-7h14" stroke="#42675d" stroke-width="2"/>`;
				return N`<g class="equipment-top" data-equipment=${r} data-style=${i.value} data-position=${a} data-state=${c} transform="translate(${m} 61)" aria-hidden="true">${t}${this.renderEquipmentActivity(r, i.value, a)}</g>`;
			}
			let h = (() => {
				switch (r) {
					case "light": return N`<rect x="-28" y="-12" width="56" height="18" rx="5" fill="#344e46"/><rect x="-23" y="-6" width="46" height="7" rx="3" fill=${l ? "#f4e99c" : "#8c9990"}/>`;
					case "filter": return i.value === "canister" ? s === "center" ? N`<path d="M0-26v11q0 5-5 8M0-15q0 5 5 8" fill="none" stroke="#293b35" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M0-24v9q0 4-4 7m4-7q0 4 4 7" fill="none" stroke="#82998d" stroke-width="2"/><ellipse cx="0" cy="-18" rx="6" ry="4" fill="#c4d9d0" fill-opacity=".7" stroke="#405c50" stroke-width="2"/><rect x="-7" y="-10" width="14" height="7" rx="2" fill="#435c51" stroke="#293b35" stroke-width="2"/><path d="M-7-8h14" stroke="#82998d" stroke-width="1.5"/><path d="M-7-7h-5q-5 0-5-4v-1q0-4 5-4h4v3h-4v3h5zM7-7h5q5 0 5-4v-1q0-4-5-4h-4v3h4v3h-5z" fill="#40594e" stroke="#293b35" stroke-width="2" stroke-linejoin="round"/><path d="M-17-16v6m34-6v6" stroke="#20342d" stroke-width="2.5" stroke-linecap="round"/>` : N`<path d="M-43-28v16q0 7 7 7h23" fill="none" stroke="#293b35" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-43-26v14q0 5 6 5h24" fill="none" stroke="#82998d" stroke-width="2" stroke-linecap="round"/><circle cx="-42" cy="-23" r="5" fill="#c4d9d0" fill-opacity=".66" stroke="#405c50" stroke-width="2"/><circle cx="-42" cy="-9" r="5" fill="#c4d9d0" fill-opacity=".66" stroke="#405c50" stroke-width="2"/><circle cx="-42" cy="-23" r="1.5" fill="#effff7" fill-opacity=".8"/><circle cx="-42" cy="-9" r="1.5" fill="#effff7" fill-opacity=".8"/><rect x="-20" y="-9" width="5" height="8" rx="1.5" fill="#60796d" stroke="#293b35" stroke-width="1.5"/><path d="M-15-8h4" stroke="#293b35" stroke-width="4" stroke-linecap="round"/><path d="M-14-12h6q5 0 5 5v3q0 4-5 4h-6z" fill="#40594e" stroke="#293b35" stroke-width="2" stroke-linejoin="round"/><path d="M-4-12v12" stroke="#20342d" stroke-width="2.5" stroke-linecap="round"/><path d="M-12-9h3" stroke="#9ab1a3" stroke-width="1.5" stroke-linecap="round"/>` : i.value === "sponge" ? N`<rect x="-19" y="-10" width="38" height="38" rx="8" fill="#40554c" stroke="#263c33" stroke-width="2"/><path d="M-15-2h30m-30 8h30m-30 8h30m-30 8h30" stroke="#799588" stroke-width="3"/><path d="M-4-10v-19h8v19" fill="#a8c6b5" stroke="#344e46" stroke-width="2"/>${l ? N`<circle cx="0" cy="-35" r="3" fill="#effff7"/>` : F}` : N`<path d="M-16-29v45q0 8 8 8h5V-29M5-29v45q0 8 8 8h5V-29" fill="none" stroke="#58776b" stroke-width="4"/><rect x="-18" y="11" width="15" height="18" rx="3" fill="#344e46"/><path d="M-15 15h9m-9 4h9m-9 4h9" stroke="#aec7b7" stroke-width="2"/>`;
					case "co2": return N`${i.value === "glass_diffuser" ? N`<path d="M-16 4q0 25 16 25T16 4z" fill="#cfe2d7" fill-opacity=".6" stroke="#58776b" stroke-width="2"/><path d="M-16 4h32M0 29v6" fill="none" stroke="#58776b" stroke-width="3"/>` : i.value === "reactor" ? N`<rect x="-12" y="-23" width="24" height="52" rx="7" fill="#8eb3a4" stroke="#58776b" stroke-width="2"/><path d="M-8-15q16 5 0 10t0 10 0 10 0 10" fill="none" stroke="#d9efe4" stroke-width="3"/>` : N`<path d="M-13 9v14q0 7 7 7H6q7 0 7-7V9" fill="#cfe2d7" stroke="#58776b" stroke-width="2"/><rect x="-16" y="5" width="32" height="9" rx="4" fill="#89a89b"/>`}${l ? N`<circle cx="-7" cy="-4" r="3" fill="#effff7"/><circle cx="5" cy="-16" r="4" fill="#effff7"/><circle cx="-4" cy="-28" r="2.5" fill="#effff7"/>` : F}`;
					case "heater": return i.value === "titanium" ? N`<rect x="-7" y="-29" width="14" height="58" rx="7" fill="#a9b5b1" stroke="#40554c" stroke-width="2"/><path d="M-4-17v35" stroke="#eef5ef" stroke-width="3"/><rect x="-8" y="-29" width="16" height="9" rx="3" fill="#40554c"/>` : i.value === "guarded" ? N`<rect x="-11" y="-29" width="22" height="58" rx="8" fill="#344e46"/><rect x="-5" y="-22" width="10" height="44" rx="4" fill=${l ? "#e2744c" : "#a4b7aa"}/><path d="M-10-18h20m-20 9h20m-20 9h20m-20 9h20m-20 9h20" stroke="#9db2a4" stroke-width="3"/>` : N`<rect x="-8" y="-29" width="16" height="58" rx="8" fill="#4b5553" stroke="#d7ded0" stroke-width="2"/><rect x="-3" y="-19" width="6" height="38" rx="3" fill=${l ? "#e2744c" : "#9ba9a1"}/>`;
					case "air_pump": return N`${i.value === "bubble_bar" ? N`<rect x="-28" y="20" width="56" height="9" rx="4" fill="#657a72" stroke="#344e46" stroke-width="2"/>` : i.value === "ring" ? N`<ellipse cx="0" cy="23" rx="24" ry="8" fill="none" stroke="#657a72" stroke-width="6"/>` : N`<path d="M-21 20h42l-5 10h-32z" fill="#657a72" stroke="#344e46" stroke-width="2"/>`}${l ? N`<circle cx="-10" cy="8" r="3" fill="#effff7"/><circle cx="2" cy="-5" r="4" fill="#effff7"/><circle cx="10" cy="-19" r="3" fill="#effff7"/>` : F}`;
					case "powerhead":
					case "wavemaker": return i.value === "gyre" ? N`<rect x="-30" y="-12" width="60" height="24" rx="9" fill="#303734" stroke="#111615" stroke-width="2"/><path d="M-24-9v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18m6-18v18" stroke="#9caea1" stroke-width="2"/>` : i.value === "submersible" ? N`<rect x="-22" y="-20" width="40" height="40" rx="7" fill="#394b43" stroke="#17231e" stroke-width="2"/><path d="M-16-13h25m-25 7h25m-25 7h25m-25 7h25M18-7h14v14H18" fill="none" stroke="#a8c6b5" stroke-width="3"/>` : i.value === "directional" ? N`<rect x="-22" y="-18" width="30" height="36" rx="8" fill="#394b43" stroke="#17231e" stroke-width="2"/><path d="M8-9h20l8 9-8 9H8z" fill="#789184" stroke="#17231e" stroke-width="2"/><circle cx="26" cy="0" r="4" fill="#233c35"/>` : i.value === "venturi" ? N`<rect x="-22" y="-18" width="35" height="36" rx="8" fill="#394b43" stroke="#17231e" stroke-width="2"/><path d="M13-7h19v14H13M2-18v-12h10" fill="none" stroke="#789184" stroke-width="4"/><circle cx="31" cy="0" r="3" fill="#effff7"/>` : N`<rect x="-24" y="-19" width="${i.value === "compact" ? 39 : 48}" height="38" rx="${i.value === "compact" ? 18 : 12}" fill="#303734" stroke="#111615" stroke-width="2"/><path d="M-15-14v28m7-30v32m7-32v32m7-30v28" stroke="#9caea1" stroke-width="2"/><circle cx="${i.value === "compact" ? 9 : 17}" cy="0" r="12" fill="#5b7066" stroke="#17231e" stroke-width="2"/>${l ? N`<path d="M30-8h12m-12 8h16m-16 8h12" stroke="#effff7" stroke-width="2"/>` : F}`;
					case "uv_sterilizer": return i.value === "inline" ? N`<rect x="-23" y="-12" width="46" height="24" rx="7" fill="#536a70" stroke="#344e58" stroke-width="2"/><path d="M-30 0h7m46 0h7M-14-5h28v10h-28z" fill="#b4e6d5" stroke="#344e58" stroke-width="3"/>` : N`<rect x="-10" y="-29" width="20" height="58" rx="9" fill="#536a70" stroke="#344e58" stroke-width="2"/><rect x="-4" y="-20" width="8" height="40" rx="3" fill=${l ? "#b4e6d5" : "#899c98"}/>`;
					case "chiller": return i.value === "thermoelectric" ? N`<rect x="-18" y="-20" width="36" height="40" rx="5" fill="#9eb4ab" stroke="#344e46" stroke-width="2"/><path d="M-12-13h24m-24 7h24m-24 7h24m-24 7h24m-24 7h24" stroke="#4b645c" stroke-width="3"/>` : N`<path d="M-22-20h44v40h-44z" fill="#607873" stroke="#344e46" stroke-width="2"/><path d="M-14-12h28v24h-28z" fill="#a9c5b9"/><path d="M0-10v20m-10-10h20m-17-7L7 7m0-14L-7 7" stroke="#4b645c" stroke-width="2"/>`;
				}
			})(), g = s === "right" && (r === "powerhead" || r === "wavemaker" || r === "filter" && i.value === "canister") ? -1 : 1;
			return N`<g class="equipment-interior" data-equipment=${r} data-style=${i.value} data-position=${a} data-state=${c} transform="translate(${m} ${f}) scale(${g} 1)" aria-hidden="true">${h}${this.renderEquipmentActivity(r, i.value, a)}</g>`;
		});
	}
	openControlsDialog() {
		this.shadowRoot?.querySelector("dialog")?.showModal();
	}
	closeControlsDialog() {
		this.shadowRoot?.querySelector("dialog")?.close();
	}
	handleTankClick() {
		let e = this.config;
		if (e) {
			if (e.tank_click_action === "more_info" && e.tank_click_entity) this.dispatchEvent(new CustomEvent("hass-more-info", {
				detail: { entityId: e.tank_click_entity },
				bubbles: !0,
				composed: !0
			}));
			else if (e.tank_click_action === "toggle" && e.tank_click_entity) this.hass?.callService("homeassistant", "toggle", { entity_id: e.tank_click_entity });
			else if (e.tank_click_action === "navigate" && e.tank_click_path) try {
				let t = new URL(e.tank_click_path, window.location.href);
				if (t.origin !== window.location.origin) return;
				window.history.pushState(null, "", t.href), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
			} catch {}
			else if (e.tank_click_action === "url" && e.tank_click_url) try {
				let t = new URL(e.tank_click_url);
				(t.protocol === "http:" || t.protocol === "https:") && window.open(t.href, "_blank", "noopener,noreferrer");
			} catch {}
		}
	}
	inlineControls(e, t) {
		if (e.length === 0) return !0;
		let n = (this.config?.show_title === !1 ? 0 : 54) + (this.config?.show_maintenance ? 44 : 0);
		if (t === "right") {
			let t = this.cardWidth <= 440, r = t ? 4 : 6;
			return e.reduce((e, n) => e + (this.accessory(n).show_name === !1 ? 34 : t ? 36 : 40), 0) + Math.max(0, e.length - 1) * r <= this.cardHeight - n - 14;
		}
		let r = this.cardWidth <= 440, i = r ? 7 : 8, a = r ? 24 : 36, o = this.controlsAreIconOnly(e) ? 88 : 112, s = Math.max(1, Math.floor((this.cardWidth - a + i) / (o + i))), c = Math.ceil(e.length / s), l = Math.max(...e.map((e) => this.accessory(e).show_name === !1 ? 34 : 40)), u = r ? 22 : 28;
		return c * l + Math.max(0, c - 1) * i + u <= this.cardHeight - n - 132;
	}
	resolvedControlsPosition(e) {
		let t = this.config?.controls_position;
		if (t === "bottom" || t === "right") return t;
		if (e.length === 0 || this.cardWidth === 0 || this.cardHeight === 0) return "bottom";
		let n = this.inlineControls(e, "bottom"), r = this.cardWidth >= 360 && this.inlineControls(e, "right"), i = this.cardWidth > this.cardHeight * 1.15;
		return r && (!n || i) ? "right" : "bottom";
	}
	renderBackgroundPlant(e) {
		switch (e) {
			case "vallisneria": return N`<g class="plant-back" aria-hidden="true">
          <path d="M300 304C278 246 276 153 300 93c-7 75 4 147 12 211zM310 304c-5-81 17-165 52-209-22 65-29 142-39 210zM328 304c19-92 59-154 94-182-34 51-54 113-78 185zM454 304c-6-94 15-164 49-204-23 74-23 135-35 206zM478 304c19-82 57-139 91-164-30 47-49 100-77 167zM523 304c-1-63 25-122 61-148-25 43-34 94-49 152z"/>
          <path class="plant-vein" d="M307 299q-15-99-7-185m21 185q8-110 32-175m112 175q-1-103 29-171m-19 171q23-91 63-139"/>
        </g>`;
			case "rotala": return N`<g class="plant-back" aria-hidden="true">
            ${[
				{
					x: 286,
					top: 143,
					lean: -8
				},
				{
					x: 307,
					top: 112,
					lean: 5
				},
				{
					x: 330,
					top: 129,
					lean: -3
				},
				{
					x: 416,
					top: 146,
					lean: 7
				},
				{
					x: 439,
					top: 103,
					lean: -6
				},
				{
					x: 465,
					top: 127,
					lean: 9
				},
				{
					x: 545,
					top: 154,
					lean: -4
				},
				{
					x: 570,
					top: 116,
					lean: 8
				}
			].map(({ x: e, top: t, lean: n }, r) => {
				let i = 305 - t, a = Array.from({ length: 6 }, (e, t) => 280 - t * 26).filter((e) => e > t + 8);
				return N`<g>
                <path class="stem" d="M${e} 305L${e + n} ${t}"/>
                ${a.map((t, a) => {
					let o = e + n * ((305 - t) / i), s = 17 + (r + a) % 3 * 2, c = 6 + (r * 2 + a) % 3;
					return N`${J(o, t, s, c, -58 - a % 2 * 8, "rotala-leaves", "rounded")}${J(o, t, s - 1, c, 58 + r % 2 * 7, "rotala-leaves", "rounded")}`;
				})}
                ${J(e + n, t + 8, 15, 5, -24, "rotala-tip-leaf", "rounded")}
                ${J(e + n, t + 8, 16, 5, 23, "rotala-tip-leaf", "rounded")}
              </g>`;
			})}
          </g>`;
			case "limnophila": return N`<g class="plant-back" aria-hidden="true">
            ${[
				{
					x: 284,
					top: 155,
					lean: -8,
					spacing: 22,
					phase: 7
				},
				{
					x: 316,
					top: 116,
					lean: 6,
					spacing: 19,
					phase: 31
				},
				{
					x: 349,
					top: 163,
					lean: -5,
					spacing: 25,
					phase: 14
				},
				{
					x: 384,
					top: 134,
					lean: 9,
					spacing: 21,
					phase: 43
				},
				{
					x: 418,
					top: 105,
					lean: -7,
					spacing: 18,
					phase: 19
				},
				{
					x: 453,
					top: 151,
					lean: 5,
					spacing: 24,
					phase: 56
				},
				{
					x: 488,
					top: 121,
					lean: -9,
					spacing: 20,
					phase: 27
				},
				{
					x: 526,
					top: 158,
					lean: 7,
					spacing: 22,
					phase: 48
				},
				{
					x: 566,
					top: 118,
					lean: -4,
					spacing: 19,
					phase: 63
				}
			].map(({ x: e, top: t, lean: n, spacing: r, phase: i }, a) => {
				let o = 305 - t, s = [], c = t + 16 + Math.sin(a * 1.7 + i) * 3;
				for (; c < 292;) s.push(c), c += r + Math.sin(s.length * 2.4 + a * 1.3) * 3.5;
				return N`<g>
                <path class="stem" d="M${e} 305L${e + n} ${t}"/>
                ${s.map((t, r) => {
					let s = e + n * ((305 - t) / o), c = 5 + Math.floor((Math.sin(a * 3.1 + r * 2.3) + 1) * 1.5), l = i + r * 43 + a * 19;
					return N`${Array.from({ length: c }, (e, n) => {
						let i = (l + n * 360 / c) * Math.PI / 180, o = 15 + Math.floor((Math.sin(a * 1.9 + r * 2.7 + n * 3.4) + 1) * 7), u = s + Math.cos(i) * o, d = t + Math.sin(i) * o, f = Math.atan2(Math.cos(i), -Math.sin(i)) * 180 / Math.PI, p = 3 + Math.floor((Math.sin(a * 2.1 + n * 1.7) + 1) * 1.5), m = Array.from({ length: p }, (e, t) => .2 + t * (.66 / Math.max(1, p - 1)));
						return N`<g>
                      <path class="limnophila-rachis" d="M${s} ${t}L${u} ${d}"/>
                      ${m.map((e, i) => {
							let o = s + (u - s) * e, c = t + (d - t) * e, l = 6 + (Math.sin(a * 1.4 + r * 2.6 + i * 4.1) + 1) * 1.8, p = 54 + (Math.sin(i * 2.8 + n) + 1) * 9;
							return N`${J(o, c, l, 2, f - p, "limnophila-leaves", "lanceolate")}${J(o, c, l - .5, 1.9, f + p, "limnophila-leaves", "lanceolate")}`;
						})}
                    </g>`;
					})}`;
				})}
              </g>`;
			})}
          </g>`;
			case "amazon_sword": return N`<g class="plant-back" aria-hidden="true">
            ${[
				{
					x: 420,
					y: 302,
					length: 159,
					width: 35,
					angle: -67
				},
				{
					x: 424,
					y: 302,
					length: 182,
					width: 39,
					angle: -51
				},
				{
					x: 428,
					y: 302,
					length: 202,
					width: 42,
					angle: -34
				},
				{
					x: 432,
					y: 302,
					length: 187,
					width: 39,
					angle: -18
				},
				{
					x: 436,
					y: 302,
					length: 207,
					width: 43,
					angle: -2
				},
				{
					x: 440,
					y: 302,
					length: 194,
					width: 40,
					angle: 15
				},
				{
					x: 444,
					y: 302,
					length: 181,
					width: 36,
					angle: 33
				},
				{
					x: 448,
					y: 302,
					length: 157,
					width: 32,
					angle: 51
				}
			].map(({ x: e, y: t, length: n, width: r, angle: i }) => {
				let a = i * Math.PI / 180, o = e + n * Math.sin(a), s = t - n * Math.cos(a);
				return N`${J(e, t, n, r, i, "sword-leaf", "lanceolate")}${Y(e, t, n, i)}<path class="sword-secondary-vein" d="M${e} ${t}Q${(e + o) / 2 + 8} ${(t + s) / 2} ${o} ${s}"/>`;
			})}
          </g>`;
			case "hygrophila": return N`<g class="plant-back" aria-hidden="true">
            ${[
				{
					x: 284,
					top: 148,
					lean: 6
				},
				{
					x: 306,
					top: 115,
					lean: -7
				},
				{
					x: 331,
					top: 135,
					lean: 8
				},
				{
					x: 413,
					top: 139,
					lean: -5
				},
				{
					x: 438,
					top: 105,
					lean: 6
				},
				{
					x: 463,
					top: 128,
					lean: -8
				},
				{
					x: 542,
					top: 153,
					lean: 5
				},
				{
					x: 566,
					top: 119,
					lean: -6
				}
			].map(({ x: e, top: t, lean: n }, r) => {
				let i = 305 - t, a = [
					274,
					242,
					210,
					178,
					146
				].filter((e) => e > t + 8);
				return N`<g>
                <path class="stem" d="M${e} 305L${e + n} ${t}"/>
                ${a.map((t, a) => {
					let o = e + n * ((305 - t) / i), s = 30 + (r + a) % 3 * 5, c = 8 + (r * 2 + a) % 3 * 1.5;
					return N`${J(o, t, s, c, -63 - a % 2 * 7, "hygrophila-leaves", "lanceolate")}${J(o, t, s - 2, c, 63 + r % 2 * 7, "hygrophila-leaves", "lanceolate")}`;
				})}
              </g>`;
			})}
          </g>`;
			default: return F;
		}
	}
	renderMidgroundPlant(e) {
		switch (e) {
			case "cryptocoryne_wendtii": return N`<g class="plant-mid" aria-hidden="true">
          <path d="M426 304q-54-29-45-83 34 7 51 66-23-56-5-104 34 26 23 94 6-63 45-83 19 37-30 91 37-41 72-31-17 40-70 47 35-23 67-7-31 31-78 18zm-9-1q-42-43-18-87 30 20 28 75-2-57 33-80 22 34-22 87 30-33 58-19-20 35-61 36"/>
          <path class="plant-vein" d="M426 297 389 236m38 60 10-86m1 86 45-72m-45 72 77-37m-78 37 62-3"/>
        </g>`;
			case "anubias_nana": return N`<g class="plant-mid" aria-hidden="true">
            <path class="rhizome" d="M371 301L500 299"/>
            ${[
				{
					rootX: 378,
					baseX: 373,
					baseY: 260,
					length: 42,
					width: 13,
					angle: -31
				},
				{
					rootX: 395,
					baseX: 393,
					baseY: 246,
					length: 46,
					width: 14,
					angle: -8
				},
				{
					rootX: 412,
					baseX: 414,
					baseY: 258,
					length: 39,
					width: 13,
					angle: 27
				},
				{
					rootX: 429,
					baseX: 427,
					baseY: 233,
					length: 48,
					width: 14,
					angle: -24
				},
				{
					rootX: 448,
					baseX: 451,
					baseY: 255,
					length: 42,
					width: 13,
					angle: 31
				},
				{
					rootX: 466,
					baseX: 468,
					baseY: 242,
					length: 43,
					width: 13,
					angle: 12
				},
				{
					rootX: 484,
					baseX: 488,
					baseY: 265,
					length: 38,
					width: 12,
					angle: 38
				}
			].map(({ rootX: e, baseX: t, baseY: n, length: r, width: i, angle: a }) => N`<g>
              ${ei(e, 300, t, n)}
              ${J(t, n, r, i, a, "anubias-leaves", "rounded")}
              ${Y(t, n, r, a)}
            </g>`)}
          </g>`;
			case "java_fern": return N`<g class="plant-mid" aria-hidden="true">
          <path class="rhizome" d="M378 300q44-8 88 0t76-2"/>
          <g class="java-fern-fronds"><path d="M396 296q-16-26-8-62 20 20 22 58zm19 1q-13-35 0-79 21 31 12 78zm21 0q-8-43 12-91 19 39 3 91zm22 0q-2-34 22-70 12 34-13 72zm23 0q2-26 24-52 8 28-15 54z"/></g>
          <path class="plant-vein" d="M403 293q-8-27-10-49m23 51q1-35 6-62m15 63q7-41 19-71m-1 72q10-30 27-54m-4 55q9-22 27-39"/>
        </g>`;
			case "bucephalandra": return N`<g class="plant-mid" aria-hidden="true">
            <path class="rhizome" d="M378 301L500 300"/>
            ${[
				{
					rootX: 385,
					baseX: 380,
					baseY: 267,
					length: 34,
					width: 8,
					angle: -38
				},
				{
					rootX: 400,
					baseX: 395,
					baseY: 254,
					length: 39,
					width: 9,
					angle: -18
				},
				{
					rootX: 414,
					baseX: 416,
					baseY: 265,
					length: 33,
					width: 8,
					angle: 29
				},
				{
					rootX: 429,
					baseX: 429,
					baseY: 246,
					length: 42,
					width: 9,
					angle: 7
				},
				{
					rootX: 444,
					baseX: 448,
					baseY: 263,
					length: 36,
					width: 8,
					angle: 34
				},
				{
					rootX: 460,
					baseX: 463,
					baseY: 251,
					length: 40,
					width: 9,
					angle: 21
				},
				{
					rootX: 475,
					baseX: 478,
					baseY: 266,
					length: 32,
					width: 7,
					angle: 39
				},
				{
					rootX: 489,
					baseX: 491,
					baseY: 255,
					length: 36,
					width: 8,
					angle: 15
				}
			].map(({ rootX: e, baseX: t, baseY: n, length: r, width: i, angle: a }) => N`<g>
              ${ei(e, 300, t, n)}
              ${J(t, n, r, i, a, "buce-leaves", "wavy")}
              ${Y(t, n, r, a)}
            </g>`)}
          </g>`;
			case "staurogyne_repens": return N`<g class="plant-mid" aria-hidden="true">
            ${[
				{
					x: 371,
					top: 248,
					lean: -5
				},
				{
					x: 391,
					top: 230,
					lean: 4
				},
				{
					x: 410,
					top: 242,
					lean: -3
				},
				{
					x: 430,
					top: 218,
					lean: 5
				},
				{
					x: 451,
					top: 239,
					lean: -4
				},
				{
					x: 472,
					top: 226,
					lean: 3
				},
				{
					x: 492,
					top: 250,
					lean: 6
				}
			].map(({ x: e, top: t, lean: n }, r) => {
				let i = 305 - t, a = [
					286,
					268,
					250,
					232
				].filter((e) => e > t + 5);
				return N`<g>
                <path class="stem" d="M${e} 305L${e + n} ${t}"/>
                ${a.map((t, a) => {
					let o = e + n * ((305 - t) / i), s = 12 + (r + a) % 3 * 2;
					return N`${J(o, t, s, 5 + a % 2, -57, "staurogyne-leaves", "rounded")}${J(o, t, s - 1, 5, 57, "staurogyne-leaves", "rounded")}`;
				})}
              </g>`;
			})}
          </g>`;
			default: return F;
		}
	}
	renderForegroundPlant(e) {
		switch (e) {
			case "dwarf_hairgrass": return N`<g class="plant-foreground" aria-hidden="true">
            ${[
				{
					x: 275,
					count: 8
				},
				{
					x: 333,
					count: 7
				},
				{
					x: 395,
					count: 9
				},
				{
					x: 465,
					count: 7
				},
				{
					x: 525,
					count: 8
				},
				{
					x: 590,
					count: 7
				}
			].map(({ x: e, count: t }, n) => N`<g>
              ${Array.from({ length: t }, (r, i) => {
				let a = (i - (t - 1) / 2) * 3.2, o = 28 + (i * 3 + n * 5) % 4 * 5, s = (i * 7 + n * 3) % 11 - 5;
				return N`<path class="grass-blades" d="M${e + a} 310Q${e + a + s * .6} ${310 - o * .48} ${e + a + s} ${310 - o}"/>`;
			})}
            </g>`)}
          </g>`;
			case "helanthium_tenellum": return N`<g class="plant-foreground" aria-hidden="true">
            ${[
				{
					x: 277,
					leaves: 4,
					height: 28
				},
				{
					x: 346,
					leaves: 5,
					height: 36
				},
				{
					x: 420,
					leaves: 4,
					height: 31
				},
				{
					x: 496,
					leaves: 5,
					height: 38
				},
				{
					x: 570,
					leaves: 4,
					height: 30
				}
			].map(({ x: e, leaves: t, height: n }, r) => N`<g>
              ${Array.from({ length: t }, (i, a) => {
				let o = -55 + a * (110 / Math.max(1, t - 1)) + (r % 2 ? 5 : -3), s = n - Math.abs(a - (t - 1) / 2) * 4 + (a + r) % 2 * 3, c = e + (a - (t - 1) / 2) * 4;
				return N`${J(c, 309, s, 8 + a % 2, o, "helanthium-leaves", "ribbon")}${Y(c, 309, s, o)}`;
			})}
            </g>`)}
          </g>`;
			case "marsilea_hirsuta": return N`<g class="plant-foreground" aria-hidden="true">
            <path class="runner" d="M260 306q52-11 97 0t91-1 91 0 91 0"/>
            ${[
				{
					x: 275,
					y: 272,
					size: .82
				},
				{
					x: 339,
					y: 263,
					size: 1
				},
				{
					x: 405,
					y: 277,
					size: .9
				},
				{
					x: 474,
					y: 267,
					size: 1.08
				},
				{
					x: 541,
					y: 275,
					size: .84
				},
				{
					x: 600,
					y: 265,
					size: .96
				}
			].map(({ x: e, y: t, size: n }, r) => N`<g>
              <path class="petiole" d="M${e} 305Q${e + (r % 2 ? 3 : -2)} 291 ${e} ${t + 3}"/>
              ${[
				-48,
				48,
				132,
				228
			].map((i, a) => J(e, t, (8 + (r + a) % 3) * n, 4.5 * n, i, "marsilea-leaves", "rounded"))}
            </g>`)}
          </g>`;
			case "glossostigma": {
				let e = [
					299,
					305,
					310
				];
				return N`<g class="plant-foreground" aria-hidden="true">
            ${e.map((e, t) => N`<path class="runner" d="M257 ${e + 4}q44-12 83 0t83-1 82 0 86-1"/>`)}
            ${e.map((e, t) => Array.from({ length: 22 }, (n, r) => {
					let i = 263 + r * 17 + t % 2 * 8, a = e + Math.sin(r * 1.4 + t) * 2, o = 9 + (r + t) % 3 * 2, s = 4.5 + (r * 2 + t) % 3 * .8, c = 42 + r % 3 * 8;
					return N`${J(i, a, o, s, -c, "glosso-leaves", "rounded")}${J(i + 2, a, o, s, c, "glosso-leaves", "rounded")}`;
				}))}
          </g>`;
			}
			case "pogostemon_helferi": return N`<g class="plant-foreground" aria-hidden="true">
            ${[
				{
					x: 290,
					size: .8,
					leaves: 7
				},
				{
					x: 378,
					size: 1.05,
					leaves: 9
				},
				{
					x: 472,
					size: .92,
					leaves: 8
				},
				{
					x: 565,
					size: .76,
					leaves: 7
				}
			].map(({ x: e, size: t, leaves: n }, r) => N`<g class="pogostemon-rosette">
              ${Array.from({ length: n }, (i, a) => {
				let o = -78 + a / (n - 1) * 156 + Math.sin(a * 1.8 + r) * 7, s = (17 + (a + r * 2) % 4 * 3) * t;
				return N`${J(e, 309, s, (5 + (a * 2 + r) % 3) * t, o, "pogostemon-leaf", "wavy")}${Y(e, 309, s, o)}`;
			})}
            </g>`)}
          </g>`;
			default: return F;
		}
	}
	renderCarpetPlant(e) {
		if (e === "none") return F;
		let t = (e, t) => Math.sin(e * 2.17 + t * 1.31);
		if (e === "monte_carlo") {
			let e = [
				{
					y: 324,
					offset: 0
				},
				{
					y: 330,
					offset: 8
				},
				{
					y: 326,
					offset: 15
				}
			];
			return N`<g class="plant-carpet" aria-hidden="true">
        ${e.map(({ y: e, offset: t }, n) => N`<path class="runner" d="M${252 + t} ${e + 3}q44-12 84 1t85-1 83 0 83-1"/>`)}
        ${e.map(({ y: e, offset: n }, r) => Array.from({ length: 22 }, (i, a) => {
				let o = 258 + n + a * 17.4, s = e + t(a, r) * 2, c = 12 + Math.round((t(a, r + 5) + 1) * 2.5), l = 4.5 + a % 3 * .6, u = 44 + a % 4 * 7;
				return N`${J(o, s, c, l, -u, "monte-carlo-leaves", "rounded")}${J(o + 2, s, c - 1, l, u, "monte-carlo-leaves", "rounded")}`;
			}))}
      </g>`;
		}
		if (e === "hc_cuba") {
			let e = [
				321,
				326,
				331
			];
			return N`<g class="plant-carpet" aria-hidden="true">
        ${e.map((e, t) => N`<path class="runner" d="M252 ${e + 2}q46-6 87 1t86-1 86 0 84-1"/>`)}
        ${e.map((e, n) => Array.from({ length: 38 }, (r, i) => {
				let a = 255 + i * 10 + n % 2 * 4, o = e + t(i, n + 2) * 1.4, s = 5.2 + (i + n) % 3 * .5;
				return N`${J(a, o, s, 2.7, -47, "hc-cuba-leaves", "rounded")}${J(a + 1.5, o, s, 2.7, 47, "hc-cuba-leaves", "rounded")}`;
			}))}
      </g>`;
		}
		return e === "java_moss" ? N`<g class="plant-carpet" aria-hidden="true">
        ${Array.from({ length: 19 }, (e, n) => {
			let r = 258 + n * 20.5, i = 14 + Math.round((t(n, 1) + 1) * 5), a = t(n, 4) * 7, o = 331 - i;
			return N`<g>
            <path class="moss-branches" d="M${r} 333Q${r + a} ${o + 9} ${r + a * .4} ${o}M${r + a * .4} ${o + 7}l${-7 - a} -7m${8 + a} 4 8-8M${r + a * .7} ${o + 15}l-9-6m10 3 8-7"/>
            ${J(r + a * .4, o + 8, 7, 2.5, -55, "moss-leaves", "lanceolate")}
            ${J(r + a * .4, o + 8, 7, 2.5, 58, "moss-leaves", "lanceolate")}
            ${J(r + a, o + 15, 6, 2.2, -60, "moss-leaves", "lanceolate")}
            ${J(r + a, o + 15, 6, 2.2, 55, "moss-leaves", "lanceolate")}
          </g>`;
		})}
      </g>` : e === "riccia_fluitans" ? N`<g class="plant-carpet" aria-hidden="true">
        ${Array.from({ length: 2 }, (e, n) => Array.from({ length: 21 }, (e, r) => {
			let i = 257 + r * 18 + n * 7, a = 332 - n * 5 + t(r, n + 3) * 2, o = 13 + Math.round((t(r, n + 8) + 1) * 4), s = i + t(r, n + 11) * 4, c = a - o * .55, l = 5 + r % 4 * 1.5;
			return N`<path class="riccia-thallus" d="M${i} ${a}L${s} ${c}M${s} ${c}L${s - l} ${a - o}M${s} ${c}L${s + l} ${a - o * (.82 + r % 3 * .04)}M${s - l * .45} ${c + o * .25}l-${l * .7} -${o * .24}m${l * .9} ${o * .15}l${l * .75} -${o * .28}"/>`;
		}))}
      </g>` : N`<g class="plant-carpet" aria-hidden="true">
      ${Array.from({ length: 2 }, (e, n) => Array.from({ length: 17 }, (e, r) => {
			let i = 258 + r * 22 + n * 9, a = 333 - n * 5, o = 18 + Math.round((t(r, n + 14) + 1) * 5), s = t(r, n + 17) * 3, c = a - o;
			return N`<g>
          <path class="fissidens-fronds" d="M${i} ${a}Q${i + s} ${a - o * .55} ${i + s} ${c}"/>
          ${[
				.2,
				.38,
				.56,
				.74,
				.9
			].map((e, t) => {
				let n = i + s * e, r = a - o * e, c = 55 + t * 3, l = 6 + t % 2;
				return N`${J(n, r, l, 2.2, -c, "fissidens-leaves", "lanceolate")}${J(n, r, l, 2.2, c, "fissidens-leaves", "lanceolate")}`;
			})}
        </g>`;
		}))}
    </g>`;
	}
	renderRockStyle(e) {
		switch (e) {
			case "seiryu": return N`<g aria-hidden="true">
          <path class="hardscape-rock seiryu-rock" d="M399 322l9-29 15-13-3-18 17-28 12 13 13-21 17 13 8 22 17 12 7 49z"/>
          <path class="hardscape-rock seiryu-rock" d="M348 324l8-21 16-9 7-18 18 9 10 17-5 24zM478 323l14-25 19-4 12 15 20 8 2 9z"/>
          <path class="seiryu-face" d="M410 314l8-20 12-11-2-16 9-16 7 11-5 22-11 13-2 17zM360 319l5-14 12-7 6-11 12 7 5 10-5 15zM491 317l8-16 14-3 8 11-15-2z"/>
          <path class="seiryu-glint" d="M414 304l10-17 7-5-5 15zM437 281l8-16 6-5-4 16zM461 269l9-14 8 5-9 12zM362 308l10-12 5 3-8 12zM494 308l8-13 8-2 6 8z"/>
        </g>`;
			case "dragon": return N`<g aria-hidden="true">
          <path class="hardscape-rock dragon-rock" d="M398 322l-4-24 14-14-6-17 17-10 2-23 16 6 13-20 16 15 21-9 4 21 19 11-8 18 17 15-17 13-1 18z"/>
          <path class="hardscape-rock dragon-rock" d="M347 323l5-19 18-12 8-20 14 11 7 22-8 18zM478 323l12-22 23-6 8 17 22 8z"/>
          <path class="dragon-face" d="M400 296l12-12-5-14 13-8 3-16 5 4-2 17-12 8 6 12-17 14zM434 278l12-19 8-14 6 6-8 15-12 17zM463 284l15-11-3-12 16-7 2 6-13 7 4 12-17 11zM492 308l11-13-6-11 8 3 6 11-12 13z"/>
          <ellipse class="dragon-pit" cx="415" cy="291" rx="7" ry="4"/><ellipse class="dragon-pit" cx="432" cy="263" rx="5" ry="7" transform="rotate(18 432 263)"/><ellipse class="dragon-pit" cx="456" cy="291" rx="9" ry="5"/><ellipse class="dragon-pit" cx="477" cy="274" rx="6" ry="4"/><ellipse class="dragon-pit" cx="497" cy="306" rx="7" ry="4"/><ellipse class="dragon-pit" cx="371" cy="306" rx="6" ry="4"/>
        </g>`;
			case "lava": return N`<g aria-hidden="true">
          <path class="hardscape-rock lava-rock" d="M403 322l-8-20 12-18-8-16 13-12 0-22 18 8 9-19 17 14 17-13 9 17 20-3 4 18 19 6-4 19 18 15-12 26z"/>
          <path class="hardscape-rock lava-rock" d="M356 323l-3-16 14-11 3-16 18 4 8 18-7 22zM466 322l12-18 18-9 11 14 19 5-3 10z"/>
          <ellipse class="lava-pore" cx="414" cy="288" rx="7" ry="5"/><circle class="lava-pore" cx="438" cy="268" r="5"/><ellipse class="lava-pore" cx="455" cy="301" rx="8" ry="5"/><circle class="lava-pore" cx="477" cy="281" r="5"/><ellipse class="lava-pore" cx="384" cy="305" rx="6" ry="4"/><circle class="lava-pore" cx="431" cy="314" r="4"/><ellipse class="lava-pore" cx="492" cy="313" rx="6" ry="3"/><circle class="lava-pore" cx="401" cy="254" r="4"/>
        </g>`;
			case "slate": return N`<g aria-hidden="true">
          <path class="slate-rock" d="M347 323l13-30 20-25 15 7-8 25 21 9-9 14z"/>
          <path class="slate-rock" d="M378 320l17-28 35-18 16 9-23 14-9 22-24-5z"/>
          <path class="slate-rock" d="M418 323l18-24 39-12 17 9-29 11-18 19z"/>
          <path class="slate-rock" d="M425 296l12-29 23-26 16 7-15 24 26-3 10 11-34 9-17 20z"/>
          <path class="slate-rock" d="M479 322l8-23 25-15 18 10-25 9-13 19z"/>
          <path class="slate-rock" d="M389 286l9-24 26-19 14 10-23 20z"/>
          <path class="slate-face" d="M365 293l15-19 6 3-9 19zm35-1 25-13-10 15-14 8zm37-1 23-30 7 3-17 30zm48 5 19-4-10 8-17 5z"/>
        </g>`;
			case "river": return N`<g aria-hidden="true">
          <path class="river-rock" d="M310 323q-11-8-4-19 8-12 25-11 20 1 27 13 5 10-6 18z"/>
          <path class="river-rock" d="M348 323q-5-10 5-18 11-9 29-5 17 4 19 15l-6 10z"/>
          <path class="river-rock" d="M383 321q-12-9-6-23 6-15 24-17 19-1 27 13 6 13-5 26z"/>
          <path class="river-rock" d="M421 324q-8-9 0-19 10-11 28-9 20 3 24 14 2 9-9 15z"/>
          <path class="river-rock" d="M459 323q-7-10 2-21 10-12 27-10 15 1 20 12 4 11-7 19z"/>
          <path class="river-rock" d="M498 323q-11-8-4-19 7-11 21-12 17-2 25 8 8 10-1 21z"/>
          <path class="river-rock" d="M534 324q-8-9-1-18 7-9 21-9 16 1 20 11 4 10-5 16z"/>
          <path class="river-rock" d="M567 324q-6-8 0-15 8-8 19-5 13 3 14 12l-5 8z"/>
          <path class="river-highlight" d="M315 304q10-8 23-4M356 310q10-7 21-3M391 294q9-6 17 0M430 311q10-6 20-2M471 299q9-6 17-1M508 311q10-7 18-3M543 300q8-5 14 0M573 312q7-4 12-1"/>
        </g>`;
			default: return F;
		}
	}
	renderSubstrateStyle(e, t) {
		let n = lr.find((t) => t.value === e) ?? lr[0], r = Math.ceil(408 / n.spacing), i = r * n.rows, a = `color-mix(in srgb, ${t} 68%, white)`, o = `color-mix(in srgb, ${t} 72%, #332c23)`;
		return N`<g aria-hidden="true">
      <path d="M248 300q45-13 94 0t96-1 92 2t110-4v37H248z" fill=${t}/>
      ${Array.from({ length: i }, (e, i) => {
			let s = Math.floor(i / r), c = i % r, l = 408 / r, u = 250 + (c + .5 + s % 2 * .28) * l + (X(i, 4) - .5) * l * .36, d = 301 + (s + 1) * 35 / (n.rows + 1) + (X(i, 8) - .5) * 4, f = n.size * (.68 + X(i, 2) * .62), p = Math.round(X(i, 6) * 70 - 35), m = i % 4 == 0 ? a : t, h = o;
			if (n.particle === "sand") return N`<circle cx=${u} cy=${d} r=${Math.max(2.2, f * (.38 + X(i, 5) * .22))} fill=${m} opacity=${.72 + X(i, 7) * .26}/>`;
			if (n.particle === "round" || n.particle === "soil") {
				let e = f * (.82 + X(i, 9) * .42), t = f * (n.particle === "soil" ? .72 : .62) * (.8 + X(i, 3) * .35);
				return N`<g>
          <ellipse cx=${u} cy=${d} rx=${e} ry=${t} transform="rotate(${p} ${u} ${d})" fill=${m} stroke=${h} stroke-width=${Math.max(.45, f * .12)}/>
          <path d="M${u - e * .5} ${d - t * .25}q${e * .35} -${t * .42} ${e * .8} -${t * .18}" fill="none" stroke=${a} stroke-width=${Math.max(.4, f * .11)} stroke-linecap="round" opacity=".8"/>
          ${n.particle === "soil" ? N`<ellipse cx=${u + e * .16} cy=${d + t * .18} rx=${e * .23} ry=${t * .2} fill=${o} opacity=".58"/>` : F}
        </g>`;
			}
			return n.particle === "shell" ? N`<path d="M${u - f} ${d + f * .35}Q${u - f * .65} ${d - f} ${u} ${d - f * .65}Q${u + f * .9} ${d - f * .35} ${u + f} ${d + f * .45}Q${u} ${d + f * .9} ${u - f} ${d + f * .35}Z" transform="rotate(${p} ${u} ${d})" fill=${m} stroke=${h} stroke-width=".8"/>` : N`<g>
        <polygon points=${Array.from({ length: 6 }, (e, t) => {
				let n = Math.PI * 2 * t / 6 + p * Math.PI / 180, r = .68 + X(i + t, 11) * .5;
				return `${u + Math.cos(n) * f * r},${d + Math.sin(n) * f * r * .9}`;
			}).join(" ")} fill=${m} stroke=${h} stroke-width=${Math.max(.55, f * .13)} stroke-linejoin="round"/>
        ${n.particle === "porous" && i % 3 != 0 ? N`<circle cx=${u + (X(i, 15) - .5) * f} cy=${d + (X(i, 17) - .5) * f * .55} r=${Math.max(.7, f * .2)} fill=${o} opacity=".9"/>` : F}
        ${n.particle === "angular" ? N`<path d="M${u - f * .45} ${d}l${f * .65} -${f * .28} ${f * .35} ${f * .12}" fill="none" stroke=${a} stroke-width=".8" opacity=".82"/>` : F}
      </g>`;
		})}
    </g>`;
	}
	renderWoodStyle(e) {
		switch (e) {
			case "spider": return N`<g aria-hidden="true">
          <path class="wood-mass" d="M405 322q5-18 25-18 18-14 32 4l10 14-67 4z"/>
          ${Z(436, 318, 440, 229, 22, 10, 4)}
          ${Z(438, 285, 365, 247, 15, 6, -8)}
          ${Z(368, 249, 332, 216, 8, 2.5, -5)}
          ${Z(405, 268, 391, 210, 8, 2.5, 2)}
          ${Z(439, 278, 508, 229, 14, 5, 8)}
          ${Z(505, 231, 551, 198, 7, 2.5, 5)}
          ${Z(442, 257, 466, 194, 11, 3.5, -4)}
          ${Z(434, 300, 359, 311, 13, 3, 8)}
          ${Z(450, 302, 545, 308, 11, 2.5, -7)}
          ${Z(390, 260, 374, 222, 6, 2, -3)}
          ${Z(492, 242, 512, 204, 6, 2, 4)}
        </g>`;
			case "manzanita": return N`<g aria-hidden="true">
          <path class="wood-mass" d="M418 322q6-19 25-19 13-14 28 1l11 18z"/>
          ${Z(440, 318, 435, 190, 21, 8, -8)}
          ${Z(436, 278, 374, 218, 14, 5, -8)}
          ${Z(375, 219, 352, 185, 7, 2, -5)}
          ${Z(437, 262, 486, 204, 13, 5, 7)}
          ${Z(484, 207, 512, 172, 7, 2, 5)}
          ${Z(433, 239, 401, 187, 10, 3, -5)}
          ${Z(433, 294, 386, 274, 11, 3, 3)}
          ${Z(447, 285, 508, 266, 10, 3, -4)}
          ${Z(435, 224, 445, 174, 8, 2, 4)}
        </g>`;
			case "mopani": return N`<g aria-hidden="true">
          <path class="mopani-wood" d="M395 322q7-15 26-16 17-11 34 1t30 15z"/>
          ${Z(425, 316, 408, 206, 36, 18, -12, "mopani-limb")}
          ${Z(418, 270, 371, 219, 22, 9, -8, "mopani-limb")}
          ${Z(417, 263, 464, 191, 24, 9, 10, "mopani-limb")}
          ${Z(435, 284, 514, 244, 22, 12, 12, "mopani-limb")}
          ${Z(400, 297, 360, 320, 18, 5, 6, "mopani-limb")}
          ${Z(451, 299, 490, 321, 18, 5, -6, "mopani-limb")}
          ${Z(428, 235, 427, 181, 18, 7, -5, "mopani-limb")}
        </g>`;
			case "malaysian": return N`<g aria-hidden="true">
          ${Z(300, 319, 411, 280, 31, 21, -15)}
          ${Z(409, 281, 512, 291, 26, 18, 19)}
          ${Z(510, 289, 604, 235, 22, 13, -14)}
          ${Z(365, 296, 337, 226, 20, 8, -8)}
          ${Z(412, 280, 430, 207, 20, 8, 5)}
          ${Z(470, 286, 501, 220, 19, 7, -6)}
          ${Z(541, 271, 585, 184, 18, 6, 7)}
          ${Z(383, 289, 360, 322, 20, 5, 5)}
          ${Z(470, 285, 494, 322, 20, 5, -6)}
          ${Z(554, 264, 572, 314, 17, 5, 7)}
        </g>`;
			case "cholla": return N`<g aria-hidden="true">
          ${Z(352, 315, 425, 245, 30, 22, 4, "cholla-wood")}
          ${Z(423, 247, 505, 188, 23, 16, -4, "cholla-wood")}
          ${Z(423, 247, 485, 291, 19, 13, 5, "cholla-wood")}
          ${Z(480, 207, 531, 220, 15, 9, 4, "cholla-wood")}
          <ellipse class="wood-hole" cx="373" cy="293" rx="5" ry="7" transform="rotate(35 373 293)"/><ellipse class="wood-hole" cx="393" cy="274" rx="5" ry="7" transform="rotate(35 393 274)"/><ellipse class="wood-hole" cx="416" cy="253" rx="5" ry="7" transform="rotate(35 416 253)"/><ellipse class="wood-hole" cx="443" cy="230" rx="5" ry="7" transform="rotate(35 443 230)"/><ellipse class="wood-hole" cx="469" cy="210" rx="5" ry="7" transform="rotate(35 469 210)"/><ellipse class="wood-hole" cx="493" cy="198" rx="4" ry="6" transform="rotate(35 493 198)"/><ellipse class="wood-hole" cx="455" cy="270" rx="4" ry="6" transform="rotate(35 455 270)"/><ellipse class="wood-hole" cx="481" cy="278" rx="4" ry="6" transform="rotate(35 481 278)"/>
        </g>`;
			default: return F;
		}
	}
	renderScene(e) {
		let { lightOn: t, showFish: n, showSchoolingFish: r, schoolingFishCount: i, schoolingFishColor: a, showGoldFish: o, goldFishCount: s, showShrimp: c, tankShape: l, substrateType: u, substrateColor: d, backgroundPlantStyle: f, midgroundPlantStyle: p, foregroundPlantStyle: m, carpetPlantStyle: h, rockStyle: g, woodStyle: _, fishCount: v, fishColors: y, shrimpCount: b, shrimpColors: ee, showBetta: te, bettaColor: x, equipment: ne } = e, re = l === "bowl" ? "M300 61h287l-8 124q-6 112-66 155H374q-60-43-66-155z" : l === "square" ? "M304 61h279v279H304z" : "M240 61h407v279H240z", S = l === "bowl" ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z" : l === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z", ie = l === "bowl" ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z" : l === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z", C = (e, t) => /^#[\da-f]{6}$/i.test(e) ? e : t, w = C(d, cr), T = C(x, "#d24f62"), ae = (this.config?.livestock ?? []).map((e, t) => {
			if (!e.type || !Object.hasOwn(G, e.type)) return F;
			let n = e.type, r = G[n], i = K(e.count, 1, 10), a = r.scale * (Number.isFinite(e.size) ? Math.min(150, Math.max(50, e.size)) : 100) / 100, o = C(e.color ?? r.color, r.color), s = e.schooling === !0, c = 390 + t % 3 * 55;
			return N`<g data-livestock=${n}>${Array.from({ length: i }, (e, i) => {
				let u = s ? c + (i % 3 - 1) * Math.max(38, 65 * a) + Math.floor(i / 3) % 2 * 16 : 345 + (i * 67 + t * 43) % 205, d = r.depth + (r.motion === "swim" ? s ? (Math.floor(i / 3) - 1) * Math.max(22, 38 * a) : (i % 3 - 1) * 23 : 0), f = r.motion === "crawl" ? 8 : r.motion === "bottom" ? 12 : 20, p = n.endsWith("_snail") ? 24 : n === "shrimp" ? 37 : n === "angelfish" || n === "discus" ? 32 : n === "kuhli_loach" ? 43 : [
					"betta",
					"guppy",
					"goldfish"
				].includes(n) ? 48 : n.endsWith("_cichlid") ? 42 : 36, m = n.endsWith("_snail") ? 23 : n === "shrimp" ? 25 : n === "angelfish" ? 41 : n === "discus" ? 28 : n === "kuhli_loach" ? 12 : n.endsWith("_cichlid") ? 30 : 35, h = q(l, u, d, p * a + f + 3, m * a + 3), g = r.motion === "crawl" ? "livestock-crawl" : r.motion === "bottom" ? "livestock-bottom" : "", _ = s ? -t * 1.7 : -(t * 1.7 + i * 2.3);
				return N`<g transform="translate(${h.x} ${h.y})"><g class="livestock-motion ${g}" style="animation-delay:${_}s"><g transform="scale(${a})">${function(e, t) {
					let n = "#504b43";
					if (e === "shrimp") return N`<g fill=${t} stroke=${n} stroke-width="1.3"><path d="M-23 0l-9-7 3 12 8 3M-23 0q5-13 18-12 17 0 23 10l10 3-10 7q-20 9-41-4z"/><path d="M-12-10q6 8 3 17m7-19q6 8 3 19m7-17q5 7 2 14M-15 7l-6 7m13-5-3 7m10-7v7m6-8 5 7M14-8q10-14 19-14M14-8q14-8 21-7" fill="none"/><circle cx="14" cy="-7" r="1.7" fill="#222"/></g>`;
					if ([
						"nerite_snail",
						"mystery_snail",
						"assassin_snail"
					].includes(e)) return N`<g stroke=${n} stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-18 8q5-6 15-6h13l9-5 3-8m-7 8 1-8M-18 8q12 6 36 2l4-4" fill="#b9aa91"/>${e === "assassin_snail" ? N`<path d="M-14 5Q-16-5-8-9L-17-20 3-14Q16-9 13 4Z" fill=${t}/><path d="M-12-15l8 7m-6 2L5 2" fill="none" stroke="#5d4933" stroke-width="4"/>` : N`<ellipse cx="-2" cy="-3" rx="15" ry=${e === "mystery_snail" ? 16 : 12} fill=${t}/>${e === "nerite_snail" ? N`<path d="M-12-11l7 16m-1-20 8 20m0-19 7 14" fill="none" stroke="#52472f" stroke-width="3"/>` : N`<path d="M5-5q0-8-8-7-8 1-7 9 1 7 7 6 5-1 4-5-1-3-4-2" fill="none" opacity=".55"/>`}`}</g>`;
					if ([
						"electric_yellow_cichlid",
						"convict_cichlid",
						"peacock_cichlid",
						"flowerhorn_cichlid",
						"demasoni_cichlid"
					].includes(e)) {
						let n = e === "flowerhorn_cichlid";
						return N`<g stroke="#35434a" stroke-width="1.1" stroke-linejoin="round">
      <path d="M-22-2Q-33-16-41-14L-38 0-41 14Q-31 16-22 4Z" fill=${t}/>
      <path d="M-18-10Q-16-21-5-22L17-20 24-13 15-9M-14 10Q-8 20 9 20L20 12 12 8" fill=${t}/>
      ${e === "electric_yellow_cichlid" ? N`<path d="M-17-15Q-8-22 6-21l11 1 5 5Q4-18-17-12Z" fill="#252e30" stroke="none"/><path d="M-3 16l11 3 9-7-2 7-11 5z" fill="#252e30" stroke="none"/>` : F}
      <path d=${n ? "M-23 0Q-19-15 6-15 10-29 23-26 35-23 33-10 39-4 35 3 28 15 7 16-14 16-23 5Z" : "M-23 0Q-17-14 4-14 22-14 31-5 36 0 31 5 23 15 4 15-16 14-23 4Z"} fill=${t}/>
      ${e === "convict_cichlid" ? N`<path d="M-18-7l1 14M-13-11l1 22M-7-13l1 26M-1-14l1 28M5-14l1 28M11-13l1 26M17-11l1 22M23-8l1 15" fill="none" stroke="#39454d" stroke-width="3.2" opacity=".85"/>` : F}
      ${e === "demasoni_cichlid" ? N`<path d="M-20-5l1 10M-15-10l1 20M-9-12l1 24M-3-13l1 26M3-13l1 26M9-13l1 26M15-11l1 22M21-8l1 16M27-5l1 9" fill="none" stroke="#172e65" stroke-width="3.5"/><path d="M-14-17l2 5m5-7 2 6m5-7 2 6m5-6 2 6m5-5 2 6" fill="none" stroke="#1c3470" stroke-width="2.5"/>` : F}
      ${e === "peacock_cichlid" ? N`<path d="M-22-1Q-15-12 2-13L7-13Q0-3 1 14-15 13-22 4Z" fill="#df8543" stroke="none" opacity=".95"/><path d="M-38-10l11 8m-11-3 12 4m-12 7 11-4m-11 9 10-7" fill="none" stroke="#e88e47" stroke-width="2"/><g fill="#359bea" stroke="none">${[
							[-16, -5],
							[-11, -8],
							[-6, -10],
							[-1, -10],
							[-18, 0],
							[-13, -2],
							[-8, -4],
							[-3, -5],
							[-17, 5],
							[-12, 3],
							[-7, 1],
							[-2, 0],
							[-12, 8],
							[-7, 6],
							[-2, 5],
							[-5, 10]
						].map(([e, t]) => N`<ellipse cx=${e} cy=${t} rx="1" ry="1.6"/>`)}</g><path d="M-17-17Q-5-23 14-19" fill="none" stroke="#96dff2" stroke-width="2"/><path d="M9-7q4 2 5 6m-4 4 4 3m-3 2 3 2" fill="none" stroke="#8ed8eb" stroke-width="1.4"/>` : F}
      ${n ? N`<path d="M-18 1q5-4 9 0 3-5 7-1 4-4 8 0 4-3 7 0" fill="none" stroke="#392b38" stroke-width="4" stroke-linecap="round"/><g fill="#a5ece8" stroke="none">${[
							[-16, -7],
							[-11, -10],
							[-5, -8],
							[1, -10],
							[7, -9],
							[-18, 7],
							[-12, 10],
							[-6, 7],
							[0, 10],
							[6, 7],
							[12, 9],
							[17, -6],
							[22, -11],
							[13, -14],
							[-27, -7],
							[-30, 4],
							[-8, -17],
							[0, -19],
							[8, -18],
							[-5, 17],
							[2, 18]
						].map(([e, t]) => N`<circle cx=${e} cy=${t} r="1.2"/>`)}</g>` : F}
      <path d="M19-8q-5 7-1 16" fill="none" stroke="#f5f4e3" opacity=".5"/><circle cx="26" cy="-4" r="2.2" fill=${n ? "#b62025" : "#1c282d"} stroke="#f4edcf" stroke-width=".7"/><path d="M30 3q4 1 5-1" fill="none"/>
    </g>`;
					}
					return e === "kuhli_loach" ? N`<g stroke=${n} stroke-width="1.3"><path d="M-35-2q10-9 24-5t28-1q12-3 19 5-3 7-16 7Q5 3-9 7t-25-3l-6 3z" fill=${t}/><path d="M-25-7l3 13m7-13 4 14m6-13 5 13m6-13 5 10m5-12 5 10" stroke="#54433d" stroke-width="4"/><circle cx="28" cy="-2" r="1.5" fill="#222"/><path d="M34 1l8 4m-8-3 7 7" fill="none"/></g>` : e === "angelfish" ? N`<g fill=${t} stroke=${n} stroke-width="1.3" stroke-linejoin="round"><path d="M-12-12L0-39 12-15Q26-10 31 0q-6 13-19 17L0 40-12 14-27 21l8-21-8-21z"/><path d="M-8-15l-1 30M2-20L1 22M12-15l-1 30" fill="none" stroke="#444b4c" stroke-width="3"/><path d="M10 15l4 22m-1-22 8 23" fill="none"/><circle cx="23" cy="-3" r="2" fill="#242928"/></g>` : e === "discus" ? N`<g fill=${t} stroke=${n} stroke-width="1.3"><path d="M-18-5l-13-9 2 26 12-7"/><ellipse cx="0" cy="0" rx="23" ry="27"/><path d="M-14-18q12 5 28 1M-19-9q16 5 36 0M-20 0q17 5 38 0M-18 9q16 5 32 0M-13 18q12 4 24-1" fill="none" stroke="#69c4c0" stroke-width="2"/><circle cx="16" cy="-5" r="2" fill="#222"/></g>` : N`<g stroke=${n} stroke-width="1.2" stroke-linejoin="round"><path d=${e === "betta" || e === "guppy" || e === "goldfish" ? "M-18 0Q-34-21-46-17L-40 0-46 17Q-30 20-18 4Z" : "M-19 0l-15-11 3 11-3 11z"} fill=${t}/><path d="M-9-11q5-13 18-12l5 13M-8 10q8 12 20 9l4-10" fill=${t}/><path d=${e === "clown_loach" || e === "tiger_loach" ? "M-23 0Q-16-12 6-12 24-11 30-2 23 10 5 11-16 11-23 3Z" : "M-20 0Q-15-14 5-14 24-13 30 0 24 13 5 14-15 13-20 2Z"} fill=${t}/>${e === "tetra" ? N`<path d="M-19 0h42" stroke="#7feeff" stroke-width="3"/><path d="M-19 5h21" stroke="#e94d4c" stroke-width="4"/>` : F}${[
						"barb",
						"clown_loach",
						"tiger_loach"
					].includes(e) ? N`<path d="M-14-9l2 18M-3-12L-1 11M10-11l2 20" fill="none" stroke="#34332f" stroke-width=${e === "clown_loach" ? "5" : "3"}/>` : F}${e === "dwarf_gourami" ? N`<path d="M-10-10l-6 17M0-12L-6 11M10-12L4 11M17-9l-5 17" stroke="#77d4d0" stroke-width="2.5"/><path d="M12 12l5 22m-2-22 9 20" fill="none"/>` : F}${e === "corydoras" ? N`<path d="M-11-8q9 8 18 0M-13 1h24M27 5l8 7m-8-7 9 3" fill="none" stroke="#776c5d" stroke-width="2"/>` : F}${e === "guppy" ? N`<circle cx="-31" cy="-6" r="2" fill="#f8d68b"/><circle cx="-34" cy="5" r="2" fill="#f8d68b"/>` : F}<path d="M10-8q-5 8 0 16" fill="none" stroke="#fff" opacity=".35"/><circle cx="22" cy="-3" r="2" fill="#202b29" stroke="#fff" stroke-width=".6"/></g>`;
				}(n, o)}</g></g></g>`;
			})}</g>`;
		}), E = [
			{
				x: 405,
				y: 180
			},
			{
				x: 520,
				y: 224
			},
			{
				x: 355,
				y: 238
			},
			{
				x: 500,
				y: 143
			},
			{
				x: 440,
				y: 115
			}
		], D = Array.from({ length: n ? v : 0 }, (e, t) => {
			let n = y[t] ?? or[t % or.length], r = t === 3 ? .78 : t === 2 ? .9 : 1, i = E[t] ?? E[0], a = q(l, i.x, i.y, 55 * r, 20 * r);
			return N`<g transform="translate(${a.x} ${a.y}) scale(${r})">
        <g class="fish" style="animation-delay:${t * -3.2}s; animation-duration:${11 + t}s">
          <path d="M-15 0l-14-10v20z" fill="${n}" stroke="#765538" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${n}" stroke="#765538" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${n}" stroke="#765538" stroke-width="1"/>
          <path d="M2-8q-5 8 0 16" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
          <circle cx="12" cy="-2" r="1.8" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), O = [
			[-30, -12],
			[-10, -18],
			[12, -12],
			[30, -4],
			[-28, 8],
			[-8, 2],
			[13, 8],
			[32, 14],
			[-15, 22],
			[10, 23]
		], k = C(a, "#62c6ca"), oe = Array.from({ length: r ? i : 0 }, (e, t) => {
			let [n, r] = O[t] ?? O[0], i = q(l, 470 + n, 157 + r, 33, 12);
			return N`<g transform="translate(${i.x} ${i.y}) scale(.58)">
        <g class="schooling-fish">
          <path d="M-15 0l-14-10v20z" fill="${k}" stroke="#315d62" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${k}" stroke="#315d62" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${k}" stroke="#315d62" stroke-width="1"/>
          <circle cx="12" cy="-2" r="1.8" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), A = [
			{
				x: 390,
				y: 205
			},
			{
				x: 535,
				y: 177
			},
			{
				x: 465,
				y: 245
			},
			{
				x: 550,
				y: 120
			},
			{
				x: 365,
				y: 155
			}
		], se = Array.from({ length: o ? s : 0 }, (e, t) => {
			let n = t === 4 ? .82 : t === 3 ? .9 : 1, r = A[t] ?? A[0], i = q(l, r.x, r.y, 70 * n, 26 * n);
			return N`<g transform="translate(${i.x} ${i.y}) scale(${n})">
        <g class="gold-fish" style="animation-delay:${t * -2.4}s">
          <path d="M-15 0q-17-19-30-13 3 10 17 15-14 5-17 15 14 7 30-10z" fill="#f49a32" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-16 0q4-17 25-16 18 1 24 16-6 15-25 16Q-12 15-16 0z" fill="#f6ad3b" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-5-13q7-15 21-10l13 11q-15-6-27 4zM-6 12q8 14 21 9l11-12q-14 7-26-3z" fill="#f08b2f" stroke="#8a4c24" stroke-width="1.2"/>
          <path d="M-1-8q-5 8 0 16" fill="none" stroke="#ffe0a0" stroke-width="2" opacity=".8"/>
          <circle cx="21" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), ce = this.renderRockStyle(g), j = this.renderWoodStyle(_), le = this.renderSubstrateStyle(u, w), ue = this.renderBackgroundPlant(f), de = this.renderMidgroundPlant(p), et = this.renderForegroundPlant(m), P = this.renderCarpetPlant(h), tt = [
			{
				x: 410,
				y: 280
			},
			{
				x: 500,
				y: 294
			},
			{
				x: 455,
				y: 270
			}
		], I = Array.from({ length: c ? b : 0 }, (e, t) => {
			let n = tt[t] ?? tt[0], r = q(l, n.x, n.y, 54, 27), i = ee[t] ?? sr[t % sr.length];
			return N`<g transform="translate(${r.x} ${r.y})">
        <g class="shrimp-motion" style="animation-delay:${t * -1.7}s">
          <path d="M-18 1l-11-8 3 12 9 4z" fill="${i}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-17 0q1-10 11-13l13 1q8 2 11 10l9 3-8 7q-8 7-22 4l-10-4z" fill="${i}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-8-11q5 7 2 17m7-17q5 7 2 17m7-13q4 6 1 12" fill="none" stroke="#ffd4b8" stroke-width="1.5" opacity=".8"/>
          <path d="M-11 7l-7 7m2-8-8 5m18 0-3 8m8-8v8m5-9 4 7m1-10 8 5" fill="none" stroke="#7d3434" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M9-10q12-14 20-13M10-9q13-8 23-8" fill="none" stroke="#7d3434" stroke-width="1" stroke-linecap="round"/>
          <circle cx="8" cy="-10" r="1.7" fill="#241e1b"/>
        </g>
      </g>`;
		}), nt = l === "square" ? "M315 83v199" : l === "bowl" ? "M318 83q4 125 50 190" : "M255 83v199", rt = l === "square" ? "M572 82v222" : l === "bowl" ? "M570 82q-4 125-50 222" : "M635 82v222", L = l === "square" ? 304 : l === "bowl" ? 348 : 240, R = l === "square" ? 279 : l === "bowl" ? 191 : 407, it = l === "rectangle" ? "220 0 447 375" : "284 0 319 375", z = q(l, 462, 263, 79, 31), B = !!(this.config?.tank_click_action && this.config.tank_click_action !== "none");
		return M`<svg class="${t ? "" : "light-off"}"
      viewBox="${it}" role=${B ? "button" : "img"} tabindex=${B ? "0" : F} aria-label="${l} aquarium"
      @click=${B ? this.handleTankClick : F} @keydown=${(e) => {
			B && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.handleTankClick());
		}}>
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water-top)"/><stop offset="1" stop-color="var(--water-bottom)"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <clipPath id="tank-interior-clip"><path d="${ie}"/></clipPath>
      </defs>
      <ellipse cx="443.5" cy="354" rx="${R * .53}" ry="13" fill="#273f37" opacity=".13"/>
      <path d="${re}" class="tank-outline"/>
      <path d="${S}" class="water"/>
      <g class="tank-interior" clip-path="url(#tank-interior-clip)">
      <path class="waterline" d="M249 104q39-5 78 0t78 0t78 0t78 0t79 0"/>
      <path class="glass-glint" d="${nt}"/>
      <path d="${rt}" fill="none" stroke="url(#glass)" stroke-width="22"/>
      ${le}
      ${ue}
      ${ce}
      ${j}
      ${de}
      ${et}
      ${P}
      ${this.renderEquipmentIllustrations(ne, l, "interior")}
      ${this.config?.livestock === void 0 ? N`<g clip-path="url(#tank-interior-clip)" aria-hidden="true">${I}</g>
      <g class="${n ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${D}</g>
      <g class="${r ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${oe}</g>
      <g class="${o ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${se}</g>
      <g class="${te ? "fish-school" : "equipment-hidden"}" aria-hidden="true">
        <g transform="translate(${z.x} ${z.y})">
          <g class="fish betta-fish">
            <path d="M-20 0q-20-24-34-4 10 18 34 8z" fill="${T}" stroke="#60404a" stroke-width="2"/>
            <path d="M-16 0q4-17 26-15 17 1 22 15-7 15-27 15Q-12 14-16 0z" fill="${T}" stroke="#60404a" stroke-width="2"/>
            <path d="M-8-12q5-17 21-16 8 11 6 17m-23 22q10 16 24 11l-5-15" fill="${T}" stroke="#60404a" stroke-width="1.5"/>
            <path d="M-7-7q-5 7 0 14" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
            <circle cx="20" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
          </g>
        </g>
      </g>` : N`<g aria-hidden="true">${ae}</g>`}
      </g>
      ${this.renderEquipmentIllustrations(ne, l, "rim")}
      <path d="M${L} 339h${R}" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M${L + 9} 344v9m${R - 18} 0v-9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
	}
	render() {
		if (!this.config || !this.hass) return F;
		let e = this.config.equipment, t = e ?? rn.filter((e) => (e === "light" || !!this.entityId(e)) && this.accessory(e).show_in_illustration !== !1).map((e) => ({
			type: e,
			entity: this.entityId(e),
			position: e === "light" ? "top_center" : e === "co2" ? "bottom_right" : (this.accessory(e).illustration_side ?? (e === "wavemaker" ? "right" : "left")) === "right" ? "middle_right" : "middle_left"
		})), n = e?.filter((e) => e.type === "light" && e.entity) ?? [], r = e ? !n.length || n.some((e) => this.hass?.states[e.entity]?.state === "on") : !this.entityId("light") || this.entity("light")?.state === "on", i = this.config.tank_shape ?? "rectangle", a = ur(this.config), o = dr(this.config), s = this.config.rocks_stones ?? "none", c = this.config.driftwood ?? "none", l = K(this.config.fish_count, 2, 5), u = K(this.config.schooling_fish_count, 5, 10), d = K(this.config.gold_fish_count, 1, 5), f = K(this.config.shrimp_count, 1, 3), p = e?.filter((e) => e.type && e.entity && e.show !== "illustration") ?? [], m = e ? e.filter((e) => e.type && e.entity).length : rn.filter((e) => !!this.entityId(e)).length, h = e ? p.map((e) => e.type) : rn.filter((e) => !!this.entityId(e) && this.accessory(e).show_control !== !1), g = this.resolvedControlsPosition(h), _ = this.inlineControls(h, g), v = this.controlsAreIconOnly(h) ? "icons-only" : "", y = {
			equipment: t,
			lightOn: r,
			showFish: this.config.show_fish !== !1,
			showSchoolingFish: this.config.show_schooling_fish === !0,
			schoolingFishCount: u,
			schoolingFishColor: this.config.schooling_fish_color ?? "#62c6ca",
			showGoldFish: this.config.show_gold_fish === !0,
			goldFishCount: d,
			backgroundPlantStyle: this.config.background_plants ?? "none",
			midgroundPlantStyle: this.config.midground_plants ?? "none",
			foregroundPlantStyle: this.config.foreground_plants ?? "none",
			carpetPlantStyle: this.config.carpet_plants ?? "none",
			rockStyle: s,
			woodStyle: c,
			showShrimp: this.config.show_shrimp === !0,
			fishCount: l,
			fishColors: this.fishColors,
			shrimpCount: f,
			shrimpColors: this.shrimpColors,
			showBetta: this.config.show_betta === !0,
			bettaColor: this.config.betta_color ?? "#d24f62",
			tankShape: i,
			substrateType: a,
			substrateColor: o
		};
		return M`<ha-card>
      ${this.config.show_title === !1 ? F : M`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${m} equipment connected</span></header>`}
      ${this.config.show_maintenance && this.config.maintenance_position !== "bottom" ? this.renderMaintenance() : F}
      <div class="content controls-${g}">
        <div class="scene">${this.renderScene(y)}</div>
        <div class="controls ${v}">
          ${_ ? e ? p.map((e) => this.renderEquipmentControl(e)) : h.map((e) => this.renderControl(e)) : h.length ? M`
            <button class="more-controls" @click=${this.openControlsDialog}>Accessories (${h.length})</button>` : F}
          ${m === 0 ? M`<p class="missing">Choose accessory entities in the card editor.</p>` : F}
        </div>
      </div>
      ${this.config.show_maintenance && this.config.maintenance_position === "bottom" ? this.renderMaintenance() : F}
      ${_ || h.length === 0 ? F : M`<dialog aria-labelledby="accessories-title" @click=${(e) => {
			e.target === e.currentTarget && this.closeControlsDialog();
		}}>
        <div class="dialog-header"><h3 id="accessories-title">Accessories</h3><button aria-label="Close" @click=${this.closeControlsDialog}>×</button></div>
        <div class="dialog-controls">${e ? p.map((e) => this.renderEquipmentControl(e, !0)) : h.map((e) => this.renderControl(e, !0))}</div>
      </dialog>`}
    </ha-card>`;
	}
};
U([nn({ attribute: !1 })], Q.prototype, "hass", void 0), U([H()], Q.prototype, "config", void 0), U([H()], Q.prototype, "cardWidth", void 0), U([H()], Q.prototype, "cardHeight", void 0), U([H()], Q.prototype, "maintenanceError", void 0), U([H()], Q.prototype, "maintenanceSaving", void 0), Q = U([dt("planted-aquarium-card")], Q);
var $ = class extends V {
	constructor(...e) {
		super(...e), this.config = { entities: {} }, this.selectedEquipment = null, this.selectedLivestock = null, this.navigationPickerUnavailable = !1;
	}
	static {
		this.styles = o`
    :host { display: block; color: var(--primary-text-color); }
    .editor { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .section { display: grid; gap: 10px; min-width: 0; margin: 0; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .section legend { padding: 0 6px; color: var(--primary-text-color); font-size: .92rem; font-weight: 650; }
    .section > :not(summary) { margin-top: 12px; }
    .field { display: grid; gap: 6px; }
    .number-field { display: grid; grid-template-columns: minmax(0, 1fr) 84px; align-items: center; gap: 10px; }
    label { color: var(--primary-text-color); font-size: .88rem; font-weight: 550; }
    input, select { box-sizing: border-box; width: 100%; min-height: 40px; padding: 8px 10px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; }
    .color-input { width: 56px; min-height: 40px; padding: 4px; }
    .number-input { width: 84px; }
    .checkbox-field { display: flex; align-items: center; gap: 9px; }
    .checkbox-field input { width: 18px; min-height: 18px; height: 18px; margin: 0; accent-color: var(--primary-color); }
    .checkbox-field { min-height: 40px; }
    ha-entity-picker { display: block; }
    ha-icon-picker { display: block; }
    ha-navigation-picker { display: block; }
    details:not(.section) { display: grid; gap: 10px; min-width: 0; padding: 8px 0; border-top: 1px solid var(--divider-color); }
    summary { overflow: hidden; color: var(--primary-text-color); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
    .section > summary { padding: 0 6px; }
    .item-list { display: grid; min-width: 0; margin: 10px 0; border-top: 1px solid var(--divider-color); }
    .item { min-width: 0; border-bottom: 1px solid var(--divider-color); }
    .item-header { display: flex; align-items: center; min-width: 0; }
    .item-toggle { display: flex; flex: 1 1 auto; align-items: center; gap: 8px; min-width: 0; min-height: 44px; padding: 8px 0; border: 0; background: transparent; color: var(--primary-text-color); font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
    .item-toggle span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .item-action { display: grid; flex: 0 0 36px; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; background: transparent; color: var(--primary-text-color); cursor: pointer; }
    .item-action:disabled { opacity: .3; cursor: default; }
    .item-toggle:focus-visible, .item-action:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .equipment-form { display: grid; gap: 10px; padding: 12px 0; border-top: 1px solid var(--divider-color); }
    .equipment-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .equipment-button { min-height: 36px; padding: 6px 12px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; cursor: pointer; }
  `;
	}
	connectedCallback() {
		super.connectedCallback(), this.loadNavigationPicker();
	}
	async loadNavigationPicker() {
		if (!customElements.get("ha-navigation-picker")) try {
			customElements.get("hui-button-card") || await window.loadCardHelpers?.(), await customElements.get("hui-button-card")?.getConfigElement?.(), this.navigationPickerUnavailable = !customElements.get("ha-navigation-picker");
		} catch {
			this.navigationPickerUnavailable = !0;
		}
	}
	setConfig(e) {
		this.config = {
			...e,
			equipment: e.equipment ? [...e.equipment] : []
		}, this.selectedEquipment !== null && this.selectedEquipment >= (e.equipment?.length ?? 0) && (this.selectedEquipment = null), this.selectedLivestock !== null && this.selectedLivestock >= (e.livestock?.length ?? 0) && (this.selectedLivestock = null);
	}
	fireConfig(e) {
		this.config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	updateName(e) {
		this.fireConfig({
			...this.config,
			name: e.currentTarget.value
		});
	}
	updateShowTitle(e) {
		this.fireConfig({
			...this.config,
			show_title: e.currentTarget.checked
		});
	}
	updateControlsPosition(e) {
		this.fireConfig({
			...this.config,
			controls_position: e.currentTarget.value
		});
	}
	updateEquipment(e, t) {
		let n = [...this.config.equipment ?? []];
		n[e] = {
			...n[e],
			...t
		}, this.fireConfig({
			...this.config,
			equipment: n
		});
	}
	updateLivestock(e, t) {
		let n = [...this.config.livestock ?? []];
		n[e] = {
			...n[e],
			...t
		}, this.fireConfig({
			...this.config,
			livestock: n
		});
	}
	moveEquipment(e, t) {
		let n = [...this.config.equipment ?? []], r = e + t;
		r < 0 || r >= n.length || ([n[e], n[r]] = [n[r], n[e]], this.selectedEquipment === e ? this.selectedEquipment = r : this.selectedEquipment === r && (this.selectedEquipment = e), this.fireConfig({
			...this.config,
			equipment: n
		}), this.updateComplete.then(() => {
			let e = this.renderRoot.querySelector(`#equipment-${t === -1 ? "up" : "down"}-${r}`);
			(e?.disabled ? this.renderRoot.querySelector(`#equipment-toggle-${r}`) : e)?.focus();
		}));
	}
	updateAccessory(e, t, n) {
		this.fireConfig({
			...this.config,
			accessories: {
				...this.config.accessories,
				[e]: {
					...this.config.accessories?.[e],
					[t]: n
				}
			}
		});
	}
	updateAccessoryEntity(e, t) {
		let n = { ...this.config.entities };
		delete n[e], this.fireConfig({
			...this.config,
			entities: n,
			accessories: {
				...this.config.accessories,
				[e]: {
					...this.config.accessories?.[e],
					entity: t.detail.value
				}
			}
		});
	}
	updateAccessoryName(e, t) {
		this.updateAccessory(e, "name", t.currentTarget.value);
	}
	updateAccessoryIcon(e, t) {
		this.updateAccessory(e, "icon", t.detail.value);
	}
	updateAccessoryToggle(e, t, n) {
		this.updateAccessory(e, t, n.currentTarget.checked);
	}
	updateVisibility(e, t) {
		this.fireConfig({
			...this.config,
			[e]: t.currentTarget.checked
		});
	}
	updateTankShape(e) {
		this.fireConfig({
			...this.config,
			tank_shape: e.currentTarget.value
		});
	}
	updateSubstrateType(e) {
		this.fireConfig({
			...this.config,
			substrate_type: e.currentTarget.value
		});
	}
	updateRockStyle(e) {
		this.fireConfig({
			...this.config,
			rocks_stones: e.currentTarget.value
		});
	}
	updateWoodStyle(e) {
		this.fireConfig({
			...this.config,
			driftwood: e.currentTarget.value
		});
	}
	updatePlantStyle(e, t) {
		this.fireConfig({
			...this.config,
			[e]: t.currentTarget.value
		});
	}
	updateCount(e, t) {
		this.fireConfig({
			...this.config,
			[e]: Number(t.currentTarget.value)
		});
	}
	updateColor(e, t) {
		this.fireConfig({
			...this.config,
			[e]: t.currentTarget.value
		});
	}
	updated() {
		let e = {
			"substrate-type": ur(this.config),
			"rocks-stones": this.config.rocks_stones ?? "none",
			driftwood: this.config.driftwood ?? "none",
			"background-plants": this.config.background_plants ?? "none",
			"midground-plants": this.config.midground_plants ?? "none",
			"foreground-plants": this.config.foreground_plants ?? "none",
			"carpet-plants": this.config.carpet_plants ?? "none",
			"schooling-fish-count": String(K(this.config.schooling_fish_count, 5, 10)),
			"gold-fish-count": String(K(this.config.gold_fish_count, 1, 5))
		};
		for (let [t, n] of Object.entries(e)) {
			let e = this.renderRoot.querySelector(`#${t}`);
			e && (e.value = n);
		}
	}
	render() {
		return M`<div class="editor">
      <details class="section"><summary>Card</summary>
        <div class="field"><label for="name">Card title</label><input id="name" .value=${this.config.name ?? "Planted aquarium"} @input=${this.updateName}></div>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_title !== !1} @change=${this.updateShowTitle}>Show title</label>
        <div class="field"><label for="controls-position">Controls position</label>
          <select id="controls-position" .value=${this.config.controls_position ?? "auto"} @change=${this.updateControlsPosition}>
            <option value="auto">Auto</option><option value="bottom">Bottom</option><option value="right">Right side</option>
          </select>
        </div>
      </details>
      <details class="section"><summary>Tank</summary>
        <div class="field"><label for="tank-shape">Shape</label>
          <select id="tank-shape" .value=${this.config.tank_shape ?? "rectangle"} @change=${this.updateTankShape}>
            <option value="square">Square</option><option value="rectangle">Rectangle</option><option value="bowl">Bowl</option>
          </select>
        </div>
        <div class="field"><label for="tank-click-action">Tank click action</label>
          <select id="tank-click-action" @change=${(e) => this.fireConfig({
			...this.config,
			tank_click_action: e.currentTarget.value
		})}>
            <option value="none" ?selected=${!this.config.tank_click_action || this.config.tank_click_action === "none"}>Nothing</option><option value="more_info" ?selected=${this.config.tank_click_action === "more_info"}>More info</option><option value="toggle" ?selected=${this.config.tank_click_action === "toggle"}>Toggle entity</option><option value="navigate" ?selected=${this.config.tank_click_action === "navigate"}>Navigate</option><option value="url" ?selected=${this.config.tank_click_action === "url"}>Open URL</option>
          </select>
        </div>
        ${this.config.tank_click_action === "more_info" || this.config.tank_click_action === "toggle" ? M`<div class="field"><label>Tank click entity</label><ha-entity-picker .hass=${this.hass} .value=${this.config.tank_click_entity ?? ""} @value-changed=${(e) => this.fireConfig({
			...this.config,
			tank_click_entity: e.detail.value
		})}></ha-entity-picker></div>` : F}
        ${this.config.tank_click_action === "navigate" ? this.navigationPickerUnavailable ? M`<div class="field"><label for="tank-click-path">Navigation path</label><input id="tank-click-path" type="text" .value=${this.config.tank_click_path ?? ""} @change=${(e) => this.fireConfig({
			...this.config,
			tank_click_path: e.currentTarget.value
		})}></div>` : M`<ha-navigation-picker .hass=${this.hass} .label=${"Navigation path"} .value=${this.config.tank_click_path ?? ""} @value-changed=${(e) => this.fireConfig({
			...this.config,
			tank_click_path: e.detail.value
		})}></ha-navigation-picker>` : F}
        ${this.config.tank_click_action === "url" ? M`<div class="field"><label for="tank-click-url">URL</label><input id="tank-click-url" type="url" .value=${this.config.tank_click_url ?? ""} @change=${(e) => this.fireConfig({
			...this.config,
			tank_click_url: e.currentTarget.value
		})}></div>` : F}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_maintenance === !0} @change=${(e) => this.fireConfig({
			...this.config,
			show_maintenance: e.currentTarget.checked
		})}>Show days since last maintenance</label>
        ${this.config.show_maintenance ? M`<div class="field"><label>Last maintenance date helper</label><ha-entity-picker .hass=${this.hass} .value=${this.config.maintenance_entity ?? ""} .includeDomains=${["input_datetime"]} @value-changed=${(e) => this.fireConfig({
			...this.config,
			maintenance_entity: e.detail.value
		})}></ha-entity-picker></div>
        <div class="field"><label for="maintenance-position">Maintenance status position</label>
          <select id="maintenance-position" @change=${(e) => this.fireConfig({
			...this.config,
			maintenance_position: e.currentTarget.value
		})}>
            <option value="top" ?selected=${this.config.maintenance_position !== "bottom"}>Top</option><option value="bottom" ?selected=${this.config.maintenance_position === "bottom"}>Bottom</option>
          </select>
        </div>` : F}
      </details>
      <details class="section"><summary>Substrate</summary>
        <div class="field"><label for="substrate-type">Substrate</label>
          <select id="substrate-type" @change=${this.updateSubstrateType}>
            ${lr.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="substrate-color">Color</label>
          <input id="substrate-color" class="color-input" type="color" .value=${dr(this.config)} @input=${(e) => this.updateColor("substrate_color", e)}></div>
      </details>
      <details class="section"><summary>Hardscape</summary>
        <div class="field"><label for="rocks-stones">Rocks and Stones</label>
          <select id="rocks-stones" @change=${this.updateRockStyle}>
            ${ir.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="driftwood">Wood</label>
          <select id="driftwood" @change=${this.updateWoodStyle}>
            ${ar.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
      </details>
      <details class="section"><summary>Softscape</summary>
        <div class="field"><label for="background-plants">Background Plants</label>
          <select id="background-plants" @change=${(e) => this.updatePlantStyle("background_plants", e)}>
            ${er.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="midground-plants">Midground Plants</label>
          <select id="midground-plants" @change=${(e) => this.updatePlantStyle("midground_plants", e)}>
            ${tr.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="foreground-plants">Foreground Plants</label>
          <select id="foreground-plants" @change=${(e) => this.updatePlantStyle("foreground_plants", e)}>
            ${nr.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="carpet-plants">Carpet Plants</label>
          <select id="carpet-plants" @change=${(e) => this.updatePlantStyle("carpet_plants", e)}>
            ${rr.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
      </details>
      <details class="section"><summary>Livestock</summary>
        <div class="item-list">${(this.config.livestock ?? []).map((e, t) => M`<div class="item">
          <div class="item-header"><button class="item-toggle" id="livestock-toggle-${t}" type="button" aria-expanded=${t === this.selectedLivestock} aria-controls="livestock-panel-${t}" @click=${() => {
			this.selectedLivestock = this.selectedLivestock === t ? null : t;
		}}><ha-icon .icon=${t === this.selectedLivestock ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon><span>${t + 1}. ${e.type && G[e.type] ? G[e.type].label : "New livestock"}</span></button></div>
          <div id="livestock-panel-${t}" ?hidden=${t !== this.selectedLivestock}>${t === this.selectedLivestock ? M`<div class="equipment-form">
          <div class="equipment-heading"><strong>${e.type && G[e.type] ? G[e.type].label : "New livestock"}</strong><button class="equipment-button" type="button" @click=${() => {
			let e = (this.config.livestock ?? []).filter((e, n) => n !== t);
			this.selectedLivestock = null, this.fireConfig({
				...this.config,
				livestock: e
			}), this.updateComplete.then(() => this.renderRoot.querySelector(e.length ? `#livestock-toggle-${Math.min(t, e.length - 1)}` : "#add-livestock")?.focus());
		}}>Remove</button></div>
          <div class="field"><label for="livestock-type-${t}">Livestock</label><select id="livestock-type-${t}" @change=${(e) => {
			let n = e.currentTarget.value;
			this.updateLivestock(t, {
				type: n,
				color: G[n].color,
				size: 100,
				count: 1,
				schooling: !1
			});
		}}><option value="" ?selected=${!e.type} disabled>Select livestock</option>${Object.keys(G).map((t) => M`<option value=${t} ?selected=${e.type === t}>${G[t].label}</option>`)}</select></div>
          ${e.type && G[e.type] ? M`
            <div class="field"><label for="livestock-color-${t}">Color</label><input id="livestock-color-${t}" class="color-input" type="color" .value=${e.color ?? G[e.type].color} @input=${(e) => this.updateLivestock(t, { color: e.currentTarget.value })}></div>
            <div class="field"><label for="livestock-size-${t}">Size (${e.size ?? 100}%)</label><input id="livestock-size-${t}" type="range" min="50" max="150" step="5" .value=${String(e.size ?? 100)} @input=${(e) => this.updateLivestock(t, { size: Number(e.currentTarget.value) })}></div>
            <div class="number-field"><label for="livestock-count-${t}">Count</label><select id="livestock-count-${t}" class="number-input" @change=${(e) => this.updateLivestock(t, { count: Number(e.currentTarget.value) })}>${Array.from({ length: 10 }, (t, n) => M`<option value=${n + 1} ?selected=${K(e.count, 1, 10) === n + 1}>${n + 1}</option>`)}</select></div>
            <div class="field"><label for="livestock-schooling-${t}">Schooling</label><select id="livestock-schooling-${t}" @change=${(e) => this.updateLivestock(t, { schooling: e.currentTarget.value === "yes" })}><option value="no" ?selected=${e.schooling !== !0}>No</option><option value="yes" ?selected=${e.schooling === !0}>Yes</option></select></div>` : F}
        </div>` : F}</div></div>`)}</div>
        <button class="equipment-button" id="add-livestock" type="button" @click=${() => {
			let e = [...this.config.livestock ?? [], {}];
			this.selectedLivestock = e.length - 1, this.fireConfig({
				...this.config,
				livestock: e
			});
		}}>Add Livestock</button>
      </details>
      <details class="section"><summary>Equipment</summary>
        <div class="item-list">${(this.config.equipment ?? []).map((e, t) => {
			let n = e.type ? on(e) : void 0, r = !!n?.top || e.type === "filter" && n?.value === "canister", i = r ? [
				{
					value: "middle_left",
					label: "Left"
				},
				{
					value: "middle_center",
					label: "Center"
				},
				{
					value: "middle_right",
					label: "Right"
				}
			] : sn.map((e) => ({
				value: e,
				label: e.split("_").map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")
			})), a = r ? `middle_${(e.position ?? "middle_center").split("_")[1]}` : e.position ?? "middle_center", o = e.type === "light" ? [
				"switch",
				"light",
				"input_boolean",
				"binary_sensor"
			] : [
				"switch",
				"input_boolean",
				"binary_sensor"
			], s = (e, n) => this.updateEquipment(t, { [e]: n.currentTarget.value }), c = e.name?.trim() || (e.type ? W[e.type] : "New equipment");
			return M`<div class="item">
            <div class="item-header"><button class="item-toggle" id="equipment-toggle-${t}" type="button" aria-expanded=${t === this.selectedEquipment} aria-controls="equipment-panel-${t}" @click=${() => {
				this.selectedEquipment = this.selectedEquipment === t ? null : t;
			}}><ha-icon .icon=${t === this.selectedEquipment ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon><span>${t + 1}. ${c}</span></button>
              <button class="item-action" id="equipment-up-${t}" type="button" aria-label=${`Move ${c} up`} title="Move up" ?disabled=${t === 0} @click=${() => this.moveEquipment(t, -1)}><ha-icon .icon=${"mdi:arrow-up"}></ha-icon></button>
              <button class="item-action" id="equipment-down-${t}" type="button" aria-label=${`Move ${c} down`} title="Move down" ?disabled=${t === (this.config.equipment?.length ?? 0) - 1} @click=${() => this.moveEquipment(t, 1)}><ha-icon .icon=${"mdi:arrow-down"}></ha-icon></button>
            </div>
            <div id="equipment-panel-${t}" ?hidden=${t !== this.selectedEquipment}>${t === this.selectedEquipment ? M`<div class="equipment-form">
            <div class="equipment-heading"><strong>${e.type ? e.name || W[e.type] : "New equipment"}</strong><button class="equipment-button" type="button" @click=${() => {
				let e = (this.config.equipment ?? []).filter((e, n) => n !== t);
				this.selectedEquipment = null, this.fireConfig({
					...this.config,
					equipment: e
				}), this.updateComplete.then(() => this.renderRoot.querySelector(e.length ? `#equipment-toggle-${Math.min(t, e.length - 1)}` : "#add-equipment")?.focus());
			}}>Remove</button></div>
            <div class="field"><label for="equipment-type-${t}">Equipment</label><select id="equipment-type-${t}" @change=${(e) => {
				let n = e.currentTarget.value;
				this.updateEquipment(t, {
					type: n,
					style: void 0,
					entity: void 0,
					name: W[n],
					icon: dn[n],
					control_type: void 0
				});
			}}><option value="" ?selected=${!e.type}>Select equipment</option>${rn.map((t) => M`<option value=${t} ?selected=${e.type === t}>${W[t]}</option>`)}</select></div>
            ${e.type ? M`
              <div class="field"><label for="equipment-style-${t}">Style</label><select id="equipment-style-${t}" @change=${(e) => s("style", e)}>${an[e.type].map((t) => M`<option value=${t.value} ?selected=${on(e).value === t.value}>${t.label}</option>`)}</select></div>
              <div class="field"><label>Entity</label><ha-entity-picker .hass=${this.hass} .value=${e.entity ?? ""} .includeDomains=${o} @value-changed=${(n) => this.updateEquipment(t, {
				entity: n.detail.value,
				control_type: n.detail.value?.startsWith("binary_sensor.") && e.control_type === "allow" ? "view" : e.control_type
			})}></ha-entity-picker></div>
              <div class="field"><label for="equipment-name-${t}">Name</label><input id="equipment-name-${t}" .value=${e.name ?? W[e.type]} @input=${(e) => this.updateEquipment(t, { name: e.currentTarget.value })}></div>
              <div class="field"><label>Icon</label><ha-icon-picker .hass=${this.hass} .value=${e.icon ?? dn[e.type]} @value-changed=${(e) => this.updateEquipment(t, { icon: e.detail.value })}></ha-icon-picker></div>
              <div class="field"><label for="equipment-label-${t}">Label</label><select id="equipment-label-${t}" @change=${(e) => s("label", e)}>${[
				["icon_name", "Icon & Name"],
				["icon", "Icon Only"],
				["name", "Name Only"]
			].map(([t, n]) => M`<option value=${t} ?selected=${(e.label ?? "icon_name") === t}>${n}</option>`)}</select></div>
              <div class="field"><label for="equipment-show-${t}">Show</label><select id="equipment-show-${t}" @change=${(e) => s("show", e)}>${[
				["both", "Illustration & Control"],
				["illustration", "Illustration Only"],
				["control", "Control Only"]
			].map(([t, n]) => M`<option value=${t} ?selected=${(e.show ?? "both") === t}>${n}</option>`)}</select></div>
              <div class="field"><label for="equipment-control-${t}">Control Type</label><select id="equipment-control-${t}" @change=${(e) => s("control_type", e)}>${[
				["allow", "Allow control"],
				["view", "View Only"],
				["more_info", "More Info"]
			].filter(([t]) => t !== "allow" || !e.entity?.startsWith("binary_sensor.")).map(([t, n]) => M`<option value=${t} ?selected=${un(e) === t}>${n}</option>`)}</select></div>
              <div class="field"><label for="equipment-position-${t}">Position</label><select id="equipment-position-${t}" @change=${(e) => s("position", e)}>${i.map(({ value: e, label: t }) => M`<option value=${e} ?selected=${a === e}>${t}</option>`)}</select></div>
            ` : F}
          </div>` : F}</div></div>`;
		})}</div>
        <button class="equipment-button" id="add-equipment" type="button" @click=${() => {
			let e = [...this.config.equipment ?? [], {}];
			this.selectedEquipment = e.length - 1, this.fireConfig({
				...this.config,
				equipment: e
			});
		}}>Add Equipment</button>
      </details>
    </div>`;
	}
};
U([nn({ attribute: !1 })], $.prototype, "hass", void 0), U([H()], $.prototype, "config", void 0), U([H()], $.prototype, "selectedEquipment", void 0), U([H()], $.prototype, "selectedLivestock", void 0), U([H()], $.prototype, "navigationPickerUnavailable", void 0), $ = U([dt("planted-aquarium-card-editor")], $), window.customCards = window.customCards || [], window.customCards.push({
	type: "planted-aquarium-card",
	name: "Planted Aquarium",
	description: "Illustrated planted aquarium with Light, Filter, and CO₂ switch controls.",
	preview: !0
});
