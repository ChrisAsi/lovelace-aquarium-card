// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", ee = h.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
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
}, te = (e, t) => !l(e, t), ne = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: te
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var b = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ne) {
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
		return this.elementProperties.get(e) ?? ne;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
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
			let i = (n.converter?.toAttribute === void 0 ? y : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? y : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? te)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
b.elementStyles = [], b.shadowRootOptions = { mode: "open" }, b[v("elementProperties")] = /* @__PURE__ */ new Map(), b[v("finalized")] = /* @__PURE__ */ new Map(), ee?.({ ReactiveElement: b }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var x = globalThis, re = (e) => e, S = x.trustedTypes, ie = S ? S.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ae = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, oe = "?" + C, se = `<${oe}>`, w = document, T = () => w.createComment(""), E = (e) => e === null || typeof e != "object" && typeof e != "function", D = Array.isArray, ce = (e) => D(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", k = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, A = />/g, j = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, de = /"/g, et = /^(?:script|style|textarea|title)$/i, tt = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), M = tt(1), N = tt(2), P = Symbol.for("lit-noChange"), F = Symbol.for("lit-nothing"), nt = /* @__PURE__ */ new WeakMap(), I = w.createTreeWalker(w, 129);
function rt(e, t) {
	if (!D(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ie === void 0 ? t : ie.createHTML(t);
}
var it = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = k;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === k ? c[1] === "!--" ? o = le : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (et.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = A : o === j ? c[0] === ">" ? (o = i ?? k, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? de : ue) : o === de || o === ue ? o = j : o === le || o === A ? o = k : (o = j, i = void 0);
		let d = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === k ? n + se : l >= 0 ? (r.push(s), n.slice(0, l) + ae + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [rt(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, L = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = it(t, n);
		if (this.el = e.createElement(l, r), I.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = I.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ae)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ot : r[1] === "?" ? st : r[1] === "@" ? ct : B
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (et.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = S ? S.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], T()), I.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], T());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === oe) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += C.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = w.createElement("template");
		return n.innerHTML = e, n;
	}
};
function R(e, t, n = e, r) {
	if (t === P) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = E(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = R(e, i._$AS(e, t.values), i, r)), t;
}
var at = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? w).importNode(t, !0);
		I.currentNode = r;
		let i = I.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new z(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new lt(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = I.nextNode(), a++);
		}
		return I.currentNode = w, r;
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
		e = R(this, e, t), E(e) ? e === F || e == null || e === "" ? (this._$AH !== F && this._$AR(), this._$AH = F) : e !== this._$AH && e !== P && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ce(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== F && E(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = L.createElement(rt(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new at(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = nt.get(e.strings);
		return t === void 0 && nt.set(e.strings, t = new L(e)), t;
	}
	k(t) {
		D(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(T()), this.O(T()), this, this.options)) : r = n[i], r._$AI(a), i++;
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
		if (i === void 0) e = R(this, e, t, 0), (a = !E(e) || e !== this._$AH && e !== P) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = R(this, r[n + o], t, o)) === P && (s = this._$AH[o]), a ||= !E(s) || s !== this._$AH[o], s === F ? e = F : e !== F && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === F ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ot = class extends B {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === F ? void 0 : e;
	}
}, st = class extends B {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== F);
	}
}, ct = class extends B {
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
}, lt = class {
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
(0, x.litHtmlPolyfillSupport)?.(L, z), (x.litHtmlVersions ??= []).push("3.3.3");
var ut = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new z(t.insertBefore(T(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, dt = globalThis, V = class extends b {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ut(t, this.renderRoot, this.renderOptions);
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
V._$litElement$ = !0, V.finalized = !0, dt.litElementHydrateSupport?.({ LitElement: V }), (0, dt.litElementPolyfillSupport)?.({ LitElement: V }), (dt.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var en = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, tn = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	hasChanged: te
}, nn = (e = tn, t, n) => {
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
function rn(e) {
	return (t, n) => typeof n == "object" ? nn(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function H(e) {
	return rn({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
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
}, G = Object.keys(W), an = {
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
}, on = [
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
], sn = [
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
], cn = [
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
], ln = [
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
], un = [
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
], dn = [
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
], er = [
	"#e6a354",
	"#65b9a2",
	"#e17f5f",
	"#d8c65c",
	"#8a9bda",
	"#ef91a8"
], tr = [
	"#d84e4e",
	"#ed7a42",
	"#d84e83",
	"#bb5540"
], nr = "#867761", K = [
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
function q(e, t, n) {
	return Number.isFinite(e) ? Math.min(n, Math.max(1, Math.floor(e))) : t;
}
function rr(e) {
	return K.some(({ value: t }) => t === e.substrate_type) ? e.substrate_type : "gravel";
}
function ir(e) {
	return e.substrate_color ?? nr;
}
function J(e, t, n, r, i, a, o = "lanceolate") {
	return N`<path class=${a} d=${o === "rounded" ? `M0 0C${r * 1.65} -${n * .2} ${r * 1.25} -${n * .82} 0 -${n}C-${r * 1.25} -${n * .82} -${r * 1.65} -${n * .2} 0 0Z` : o === "ribbon" ? `M0 0C${r} -${n * .28} ${r * .55} -${n * .76} 1 -${n}C-${r * .8} -${n * .7} -${r * .5} -${n * .25} 0 0Z` : o === "wavy" ? `M0 0C${r * 1.3} -${n * .16} ${r * .35} -${n * .3} ${r} -${n * .43}C${r * 1.65} -${n * .58} ${r * .35} -${n * .76} 0 -${n}C-${r * .8} -${n * .78} -${r * .3} -${n * .65} -${r} -${n * .5}C-${r * 1.5} -${n * .32} -${r * .25} -${n * .16} 0 0Z` : `M0 0Q${r} -${n * .34} 0 -${n}Q-${r} -${n * .34} 0 0Z`} transform="translate(${e} ${t}) rotate(${i})"/>`;
}
function Y(e, t, n, r) {
	return N`<path class="plant-vein" d="M0 0Q-1 -${n * .48} 0 -${n}" transform="translate(${e} ${t}) rotate(${r})"/>`;
}
function ar(e, t, n, r) {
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
		super(...e), this.fishColors = [], this.shrimpColors = [], this.cardWidth = 0, this.cardHeight = 0;
	}
	static getStubConfig() {
		return {
			name: "Planted aquarium",
			show_title: !0,
			controls_position: "auto",
			entities: {}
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
      --co2: #272d2c;
      --co2-accent: #d2e27a;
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
    .scene { display: flex; flex: 1 1 auto; align-items: center; justify-content: center; min-height: 0; padding: 4px 12px 0; }
    svg { display: block; width: 100%; height: auto; max-height: 100%; object-fit: contain; overflow: visible; }
    .equipment-hidden { display: none; }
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
    .diffuser { fill: #4a5750; stroke: #d1d9bf; stroke-width: 1.5; }
    .diffuser-stone { fill: #b9d1c1; stroke: #5a7668; stroke-width: 1.5; }
    .hose { fill: none; stroke: #253938; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .hose-highlight { fill: none; stroke: #89aaa0; stroke-width: 1; opacity: .8; }
    .canister { fill: var(--co2); stroke: #151a19; stroke-width: 2; }
    .canister-band { fill: var(--co2-accent); }
    .metal { fill: #bac5b8; stroke: #505d56; stroke-width: 1.5; }
    .gauge { fill: #f2f0dc; stroke: #555e55; stroke-width: 2; }
    .bubble { fill: #effff7; stroke: #71ac9a; stroke-width: 1.4; opacity: .82; transform-box: fill-box; transform-origin: center; animation: rise 2.8s ease-in infinite; }
    .bubble:nth-of-type(2n) { animation-delay: .8s; }
    .bubble:nth-of-type(3n) { animation-delay: 1.5s; }
    .fish-school { clip-path: url(#tank-interior-clip); transform-box: view-box; transition: transform .75s ease; }
    .light-off .fish-school { transform: translateY(14%); }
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
    .filter-spray { fill: none; stroke: #d4fff0; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 2 7; animation: flow 1.2s linear infinite; }
    .filter-off .filter-spray { opacity: .15; animation: none; }
    .equipment-flow { fill: none; stroke: #effff7; stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 5 7; opacity: 0; }
    .pump-on .equipment-flow { opacity: .9; animation: current-flow 1s linear infinite; }
    .pump-on .pump-rotor { transform-box: fill-box; transform-origin: center; animation: rotor-spin .85s linear infinite; }
    .co2-off .bubble { opacity: .15; animation-play-state: paused; }
    .content { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; min-height: 0; }
    .controls { display: grid; flex: 0 0 auto; grid-template-columns: repeat(auto-fit, minmax(min(100%, 112px), 1fr)); gap: 8px; padding: 10px 18px 18px; }
    .content.controls-right { display: grid; grid-template-columns: minmax(0, 1fr) minmax(128px, .38fr); grid-template-rows: minmax(0, 1fr); align-items: stretch; gap: 0; padding: 2px 12px 12px; }
    .content.controls-right .scene { width: 100%; height: 100%; min-width: 0; overflow: hidden; padding: 0; }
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
    @keyframes rise { from { transform: translateY(8px); opacity: .35; } to { transform: translateY(-20px); opacity: .9; } }
    @keyframes flow { to { stroke-dashoffset: -28; } }
    @keyframes current-flow { to { stroke-dashoffset: -24; } }
    @keyframes rotor-spin { to { transform: rotate(360deg); } }
    @keyframes swim {
      0% { transform: translateX(-22px) scaleX(1); }
      44% { transform: translateX(22px) scaleX(1); }
      50% { transform: translateX(22px) scaleX(-1); }
      94% { transform: translateX(-22px) scaleX(-1); }
      100% { transform: translateX(-22px) scaleX(1); }
    }
    @keyframes tail-wag { to { transform: rotate(12deg); } }
    @keyframes shrimp-walk { 0%, 100% { transform: translateX(-18px) translateY(1px); } 50% { transform: translateX(18px) translateY(-2px); } }
    @keyframes shrimp-legs { to { transform: translateY(2px); } }
    @container (max-width: 440px) {
      .header { padding: 16px 16px 2px; }
      .scene { padding-inline: 5px; }
      .controls { gap: 7px; padding: 8px 12px 14px; }
      .content.controls-right { grid-template-columns: minmax(0, 1fr) minmax(108px, .46fr); padding: 2px 8px 10px; }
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
    }
  `;
	}
	setConfig(e) {
		if (!e || typeof e != "object") throw Error("Invalid aquarium card configuration");
		this.config = e, this.fishColors = this.randomColors(q(e.fish_count, 2, 5), er), this.shrimpColors = this.randomColors(q(e.shrimp_count, 1, 3), tr);
	}
	firstUpdated() {
		this.resizeObserver = new ResizeObserver(([e]) => {
			this.cardWidth = e?.contentRect.width ?? 0, this.cardHeight = e?.contentRect.height ?? 0;
		}), this.resizeObserver.observe(this);
	}
	disconnectedCallback() {
		this.resizeObserver?.disconnect(), super.disconnectedCallback();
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
        ${c ? M`<ha-icon .icon=${o.icon || an[e]} title=${s}></ha-icon>` : F}
        ${l ? M`<div class="control-copy"><strong>${s}</strong>${u ? F : M`<span>${n?.attributes.friendly_name ?? a}</span>`}</div>` : F}
      </div>
      ${u ? M`<span class="control-status" aria-label="${s}: ${a}">${a}</span>` : M`
        <button role="switch" aria-label="${s}: ${a}" aria-checked=${r ? "true" : "false"} ?disabled=${i}
          @click=${() => this.toggle(e)}></button>`}
    </div>`;
	}
	openControlsDialog() {
		this.shadowRoot?.querySelector("dialog")?.showModal();
	}
	closeControlsDialog() {
		this.shadowRoot?.querySelector("dialog")?.close();
	}
	inlineControls(e, t) {
		if (e.length === 0) return !0;
		let n = this.config?.show_title === !1 ? 0 : 54;
		if (t === "right") {
			let t = this.cardWidth <= 440, r = t ? 4 : 6;
			return e.reduce((e, n) => e + (this.accessory(n).show_name === !1 ? 34 : t ? 36 : 40), 0) + Math.max(0, e.length - 1) * r <= this.cardHeight - n - 14;
		}
		let r = this.cardWidth <= 440, i = r ? 7 : 8, a = r ? 24 : 36, o = this.controlsAreIconOnly(e) ? 88 : 112, s = Math.max(1, Math.floor((this.cardWidth - a + i) / (o + i))), c = Math.ceil(e.length / s), l = Math.max(...e.map((e) => this.accessory(e).show_name === !1 ? 34 : 40)), u = i, d = r ? 22 : 28;
		return c * l + Math.max(0, c - 1) * u + d <= this.cardHeight - n - 132;
	}
	resolvedControlsPosition(e) {
		let t = this.config?.controls_position;
		if (t === "bottom" || t === "right") return t;
		if (e.length === 0 || this.cardWidth === 0 || this.cardHeight === 0) return "bottom";
		let n = this.inlineControls(e, "bottom"), r = this.cardWidth >= 360 && this.inlineControls(e, "right"), i = this.cardWidth > this.cardHeight * 1.15;
		return r && (!n || i) ? "right" : "bottom";
	}
	renderAccessoryIllustration(e, t, n) {
		if (!t || [
			"light",
			"filter",
			"co2"
		].includes(e)) return F;
		let { left: r, right: i, center: a, outer: o } = {
			square: {
				left: 319,
				right: 568,
				center: 444,
				outer: 590
			},
			rectangle: {
				left: 256,
				right: 631,
				center: 444,
				outer: 651
			},
			bowl: {
				left: 319,
				right: 568,
				center: 444,
				outer: 590
			}
		}[n];
		switch (e) {
			case "heater": return N`<g aria-hidden="true"><rect x="${r + 22}" y="153" width="13" height="104" rx="6" fill="#4b5553" stroke="#d7ded0" stroke-width="2"/><rect x="${r + 26}" y="164" width="5" height="78" rx="2" fill="#e2744c"/><circle cx="${r + 28}" cy="151" r="8" fill="#d5ddd1" stroke="#4b5553" stroke-width="2"/></g>`;
			case "air_pump": return N`<g aria-hidden="true"><rect x="77" y="39" width="66" height="42" rx="8" fill="#536960" stroke="#304b42" stroke-width="2"/><path d="M87 49h26v19H87z" fill="#9fb8a9" stroke="#304b42" stroke-width="2"/><circle cx="129" cy="51" r="4" fill="#d5e18a"/><path d="M110 81v19q0 12 13 12h26q12 0 12 12v146q0 18 18 18h252q14 0 14-14v-13" fill="none" stroke="#526a61" stroke-width="3"/><path d="M${a - 13} 293h26l-4 9h-18z" fill="#657a72" stroke="#344e46" stroke-width="2"/><circle cx="${a - 8}" cy="277" r="3" fill="#effff7"/><circle cx="${a + 1}" cy="265" r="4" fill="#effff7"/><circle cx="${a + 8}" cy="249" r="2.5" fill="#effff7"/></g>`;
			case "powerhead":
			case "wavemaker": {
				let t = e === "powerhead", n = this.accessory(e), a = n.illustration_side ?? (t ? "left" : "right"), o = n.illustration_size ?? "large", s = o === "small" ? .5 : o === "medium" ? .75 : 1, c = `translate(${a === "left" ? r + 2 : i - 2} 198) scale(${a === "left" ? s : -s} ${s}) translate(-10 -198)`;
				return N`<g class="${this.entity(e)?.state === "on" ? "pump-on" : ""}" transform="${c}" aria-hidden="true">
          <ellipse cx="10" cy="198" rx="11" ry="28" fill="#151918" stroke="#89948d" stroke-width="2"/>
          <ellipse cx="10" cy="198" rx="6" ry="21" fill="#303734" stroke="#69766e" stroke-width="1.5"/>
          <path d="M18 184h10v28H18m-1-20 12 3m-12 9 12-3" fill="none" stroke="#929c94" stroke-width="4" stroke-linecap="round"/>
          <path d="M25 181q8-5 18-3l19 5q8 2 10 10v10q-2 8-10 10l-19 5q-10 2-18-3z" fill="#252a28" stroke="#101514" stroke-width="2"/>
          <path d="M31 183q8-4 15-2l13 4q6 2 7 8v10q-1 6-7 8l-13 4q-7 2-15-2z" fill="#39403d" stroke="#717b73" stroke-width="1.5"/>
          <path d="M32 185v26m7-27v28m7-27v26m7-24v22m7-19v16" fill="none" stroke="#111615" stroke-width="3"/>
          <circle cx="70" cy="198" r="17" fill="#171c1a" stroke="#7d8981" stroke-width="3"/>
          <circle cx="70" cy="198" r="12" fill="#303734" stroke="#0f1312" stroke-width="2"/>
          <g class="pump-rotor" fill="#929d94" stroke="#111615" stroke-width="1.2">
            <path d="M69 196q-6-12 0-13 7 1 4 13z"/>
            <path d="M72 198q12-6 13 0-1 7-13 4z"/>
            <path d="M70 200q6 12 0 13-7-1-4-13z"/>
            <path d="M67 198q-12 6-13 0 1-7 13-4z"/>
          </g>
          <circle cx="70" cy="198" r="3" fill="#c1cbc2"/>
          <path class="equipment-flow" d="M88 181q8 8 16 0t16 0 16 0 16 0M88 198h58m-58 17q8-8 16 0t16 0 16 0 16 0"/>
        </g>`;
			}
			case "uv_sterilizer": return N`<g aria-hidden="true"><rect x="${a + 37}" y="157" width="19" height="113" rx="9" fill="#536a70" stroke="#344e58" stroke-width="2"/><rect x="${a + 43}" y="168" width="7" height="90" rx="3" fill="#b4e6d5" opacity=".9"/><path d="M${a + 36} 169h21m-21 88h21" stroke="#d7e8d8" stroke-width="3"/></g>`;
			case "protein_skimmer": return N`<g aria-hidden="true"><rect x="${r + 49}" y="47" width="51" height="42" rx="7" fill="#506960" stroke="#304b42" stroke-width="2"/><path d="M${r + 57} 47v-9q0-5 5-5h25q5 0 5 5v9M${r + 61} 60h27v19h-27z" fill="#a8c6b5" stroke="#304b42" stroke-width="2"/><circle cx="${r + 74}" cy="71" r="3" fill="#effff7"/><circle cx="${r + 82}" cy="64" r="2.5" fill="#effff7"/><path d="M${r + 99} 68h16v13h-16" fill="none" stroke="#506960" stroke-width="4"/></g>`;
			case "chiller": return N`<g aria-hidden="true"><rect x="${o}" y="191" width="55" height="91" rx="8" fill="#607873" stroke="#344e46" stroke-width="2"/><path d="M${o + 11} 206h33v33h-33z" fill="#a9c5b9" stroke="#344e46" stroke-width="2"/><circle cx="${o + 27}" cy="222" r="10" fill="none" stroke="#4b645c" stroke-width="2"/><path d="M${o + 27} 212v20m-9-10h18m-16-7 14 14m0-14-14 14M${i - 7} 197h10v13h-10m0 64h10v10h-10" fill="none" stroke="#506960" stroke-width="2"/></g>`;
			default: return F;
		}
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
              ${ar(e, 300, t, n)}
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
              ${ar(e, 300, t, n)}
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
		let n = K.find((t) => t.value === e) ?? K[0], r = Math.ceil(408 / n.spacing), i = r * n.rows, a = `color-mix(in srgb, ${t} 68%, white)`, o = `color-mix(in srgb, ${t} 72%, #332c23)`;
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
		let { lightOn: t, filterOn: n, co2On: r, showFilter: i, showCo2: a, showFish: o, showSchoolingFish: s, schoolingFishCount: c, schoolingFishColor: l, showGoldFish: u, goldFishCount: d, showShrimp: f, tankShape: p, substrateType: m, substrateColor: h, backgroundPlantStyle: g, midgroundPlantStyle: _, foregroundPlantStyle: ee, carpetPlantStyle: v, rockStyle: y, woodStyle: te, fishCount: ne, fishColors: b, shrimpCount: x, shrimpColors: re, showBetta: S, bettaColor: ie, showAccessories: ae } = e, C = p === "bowl" ? "M300 61h287l-8 124q-6 112-66 155H374q-60-43-66-155z" : p === "square" ? "M304 61h279v279H304z" : "M240 61h407v279H240z", oe = p === "bowl" ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z" : p === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z", se = p === "bowl" ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z" : p === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z", w = (e, t) => /^#[\da-f]{6}$/i.test(e) ? e : t, T = w(h, nr), E = w(ie, "#d24f62"), D = [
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
		], ce = Array.from({ length: o ? ne : 0 }, (e, t) => {
			let n = D[t] ?? D[0], r = b[t] ?? er[t % er.length], i = t === 3 ? .78 : t === 2 ? .9 : 1;
			return N`<g transform="translate(${n.x} ${n.y}) scale(${i})">
        <g class="fish" style="animation-delay:${t * -3.2}s; animation-duration:${11 + t}s">
          <path d="M-15 0l-14-10v20z" fill="${r}" stroke="#765538" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${r}" stroke="#765538" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${r}" stroke="#765538" stroke-width="1"/>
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
		], k = w(l, "#62c6ca"), le = Array.from({ length: s ? c : 0 }, (e, t) => {
			let [n, r] = O[t] ?? O[0];
			return N`<g transform="translate(${470 + n} ${157 + r}) scale(.58)">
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
		], j = Array.from({ length: u ? d : 0 }, (e, t) => {
			let n = A[t] ?? A[0], r = t === 4 ? .82 : t === 3 ? .9 : 1;
			return N`<g transform="translate(${n.x} ${n.y}) scale(${r})">
        <g class="gold-fish" style="animation-delay:${t * -2.4}s">
          <path d="M-15 0q-17-19-30-13 3 10 17 15-14 5-17 15 14 7 30-10z" fill="#f49a32" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-16 0q4-17 25-16 18 1 24 16-6 15-25 16Q-12 15-16 0z" fill="#f6ad3b" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-5-13q7-15 21-10l13 11q-15-6-27 4zM-6 12q8 14 21 9l11-12q-14 7-26-3z" fill="#f08b2f" stroke="#8a4c24" stroke-width="1.2"/>
          <path d="M-1-8q-5 8 0 16" fill="none" stroke="#ffe0a0" stroke-width="2" opacity=".8"/>
          <circle cx="21" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), ue = this.renderRockStyle(y), de = this.renderWoodStyle(te), et = this.renderSubstrateStyle(m, T), tt = this.renderBackgroundPlant(g), P = this.renderMidgroundPlant(_), F = this.renderForegroundPlant(ee), nt = this.renderCarpetPlant(v), I = [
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
		], rt = Array.from({ length: f ? x : 0 }, (e, t) => {
			let n = I[t] ?? I[0], r = re[t] ?? tr[t % tr.length];
			return N`<g transform="translate(${n.x} ${n.y})">
        <g class="shrimp-motion" style="animation-delay:${t * -1.7}s">
          <path d="M-18 1l-11-8 3 12 9 4z" fill="${r}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-17 0q1-10 11-13l13 1q8 2 11 10l9 3-8 7q-8 7-22 4l-10-4z" fill="${r}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-8-11q5 7 2 17m7-17q5 7 2 17m7-13q4 6 1 12" fill="none" stroke="#ffd4b8" stroke-width="1.5" opacity=".8"/>
          <path d="M-11 7l-7 7m2-8-8 5m18 0-3 8m8-8v8m5-9 4 7m1-10 8 5" fill="none" stroke="#7d3434" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M9-10q12-14 20-13M10-9q13-8 23-8" fill="none" stroke="#7d3434" stroke-width="1" stroke-linecap="round"/>
          <circle cx="8" cy="-10" r="1.7" fill="#241e1b"/>
        </g>
      </g>`;
		}), it = p === "square" ? "translate(64 0)" : "", L = p === "square" ? "translate(-58 0)" : p === "bowl" ? "translate(-150 20)" : "", R = p === "square" ? "M315 83v199" : p === "bowl" ? "M318 83q4 125 50 190" : "M255 83v199", at = p === "square" ? "M572 82v222" : p === "bowl" ? "M570 82q-4 125-50 222" : "M635 82v222", z = p === "square" ? 304 : p === "bowl" ? 348 : 240, B = p === "square" ? 279 : p === "bowl" ? 191 : 407, ot = p === "rectangle" ? "M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h280q12 0 12-12v-67" : `M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h${p === "square" ? 222 : 130}q12 0 12-12v-67`, st = p === "rectangle" ? "M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h278q10 0 10-10v-66" : `M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h${p === "square" ? 220 : 128}q10 0 10-10v-66`;
		return M`<svg class="${t ? "" : "light-off"} ${n ? "" : "filter-off"} ${r ? "" : "co2-off"}"
      viewBox="0 0 760 390" role="img" aria-label="${p} aquarium">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water-top)"/><stop offset="1" stop-color="var(--water-bottom)"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <clipPath id="tank-interior-clip"><path d="${se}"/></clipPath>
      </defs>
      <ellipse cx="405" cy="354" rx="312" ry="19" fill="#273f37" opacity=".13"/>
      <g class="${a ? "" : "equipment-hidden"}" aria-hidden="true">
        <rect class="canister" x="62" y="141" width="94" height="194" rx="27"/>
        <path class="canister-band" d="M64 182h90v13H64zM64 301h90v12H64z"/>
        <path d="M76 155q33-19 66 0v9q-33-10-66 0" fill="#606966" opacity=".62"/>
        <rect class="metal" x="91" y="123" width="37" height="24" rx="5"/>
        <rect class="metal" x="82" y="114" width="54" height="12" rx="3"/>
        <path class="metal" d="M108 101v13m-13-5h26" stroke="#69766d" stroke-width="4" stroke-linecap="round"/>
        <circle class="gauge" cx="135" cy="129" r="17"/>
        <path d="M125 131a11 11 0 0 1 19-8" fill="none" stroke="#658857" stroke-width="3"/>
        <path d="m135 129 7-8" stroke="#43534a" stroke-width="2" stroke-linecap="round"/>
        <rect x="76" y="220" width="66" height="36" rx="4" fill="#242b28" opacity=".82"/>
        <text x="109" y="236" fill="#d5e18a" font-size="9" font-family="sans-serif" text-anchor="middle" letter-spacing="1">PAINTBALL</text>
        <text x="109" y="248" fill="#f2f0dd" font-size="8" font-family="sans-serif" text-anchor="middle">CO₂ SYSTEM</text>
      </g>
      <path d="${C}" class="tank-outline"/>
      <path d="${oe}" class="water"/>
      <g class="${ae.light === !1 ? "equipment-hidden" : ""}" aria-hidden="true">
        <g class="${p === "bowl" ? "equipment-hidden" : ""}">
          <rect x="350" y="50" width="187" height="9" rx="4" fill="#344e46"/>
          <rect x="356" y="47" width="175" height="5" rx="2.5" fill="#d9ec9b" opacity=".9"/>
          <path class="${t ? "" : "equipment-hidden"}" d="M356 57h175v5H356z" fill="#fff2b0" opacity=".55"/>
        </g>
        <g class="${p === "bowl" ? "" : "equipment-hidden"}">
          <path d="M343 59v-8q0-8 9-8h182q9 0 9 8v8" fill="none" stroke="#344e46" stroke-width="6" stroke-linecap="round"/>
          <path class="${t ? "" : "equipment-hidden"}" d="M351 57h184" stroke="#fff2b0" stroke-width="5" opacity=".65"/>
        </g>
      </g>
      <g class="${i && p !== "bowl" ? "" : "equipment-hidden"}" transform="${it}" aria-hidden="true">
        <rect x="251" y="42" width="43" height="23" rx="4" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M258 59v18h14v-8h23v10h-31v-13h-12V59z" fill="#536f64" stroke="#344e46" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <g class="tank-interior" clip-path="url(#tank-interior-clip)">
      <g class="${i && p !== "bowl" ? "" : "equipment-hidden"}" transform="${it}" aria-hidden="true">
        <path class="filter-spray" d="M293 79q20 3 34 14t18 8"/>
        <circle cx="304" cy="84" r="1.7" fill="#effff7"/><circle cx="315" cy="90" r="1.5" fill="#effff7"/><circle cx="326" cy="98" r="1.8" fill="#effff7"/>
      </g>
      <g class="${i && p === "bowl" ? "" : "equipment-hidden"}" aria-hidden="true">
        <rect x="345" y="139" width="22" height="142" rx="9" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M349 151v112m14-112v112" stroke="#91aa91" stroke-width="2" stroke-dasharray="3 5"/>
        <path class="filter-spray" d="M356 139q9-8 18 0"/>
        <rect x="338" y="273" width="36" height="13" rx="5" fill="#344e46"/>
      </g>
      <path class="waterline" d="M249 104q39-5 78 0t78 0t78 0t78 0t79 0"/>
      <path class="glass-glint" d="${R}"/>
      <path d="${at}" stroke="url(#glass)" stroke-width="22"/>
      ${et}
      ${tt}
      ${ue}
      ${de}
      ${P}
      ${F}
      ${nt}
      <g clip-path="url(#tank-interior-clip)" aria-hidden="true">${rt}</g>
      <g class="${o ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${ce}</g>
      <g class="${s ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${le}</g>
      <g class="${u ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${j}</g>
      <g class="${S ? "fish-school" : "equipment-hidden"}" aria-hidden="true">
        <g transform="translate(462 263)">
          <g class="fish betta-fish">
            <path d="M-20 0q-20-24-34-4 10 18 34 8z" fill="${E}" stroke="#60404a" stroke-width="2"/>
            <path d="M-16 0q4-17 26-15 17 1 22 15-7 15-27 15Q-12 14-16 0z" fill="${E}" stroke="#60404a" stroke-width="2"/>
            <path d="M-8-12q5-17 21-16 8 11 6 17m-23 22q10 16 24 11l-5-15" fill="${E}" stroke="#60404a" stroke-width="1.5"/>
            <path d="M-7-7q-5 7 0 14" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
            <circle cx="20" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
          </g>
        </g>
      </g>
      </g>
      <g class="${a ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="hose" d="${ot}"/>
        <path class="hose-highlight" d="${st}"/>
      </g>
      <g class="${a ? "" : "equipment-hidden"}" clip-path="url(#tank-interior-clip)" aria-hidden="true">
      <g transform="${L}">
        <circle cx="630" cy="232" r="6" fill="#d9e3d6" stroke="#5a7668" stroke-width="2"/>
        <path class="diffuser" d="M602 226v20q0 5 5 5h5q5 0 5-5v-20"/>
        <rect class="diffuser-stone" x="599" y="220" width="23" height="10" rx="5"/>
        <circle class="bubble" cx="604" cy="211" r="3"/><circle class="bubble" cx="590" cy="199" r="4"/><circle class="bubble" cx="610" cy="185" r="2.5"/>
        <circle class="bubble" cx="595" cy="169" r="3"/><circle class="bubble" cx="607" cy="153" r="2.5"/>
      </g>
      </g>
      ${G.map((e) => this.renderAccessoryIllustration(e, ae[e] === !0, p))}
      <path d="M${z} 339h${B}" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M${z + 9} 344v9m${B - 18} 0v-9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
	}
	render() {
		if (!this.config || !this.hass) return F;
		let e = !this.entityId("light") || this.entity("light")?.state === "on", t = this.entity("filter")?.state === "on", n = this.entity("co2")?.state === "on", r = !!this.entityId("filter") && this.accessory("filter").show_in_illustration !== !1, i = !!this.entityId("co2") && this.accessory("co2").show_in_illustration !== !1, a = this.config.tank_shape ?? "rectangle", o = rr(this.config), s = ir(this.config), c = this.config.rocks_stones ?? "none", l = this.config.driftwood ?? "none", u = q(this.config.fish_count, 2, 5), d = q(this.config.schooling_fish_count, 5, 10), f = q(this.config.gold_fish_count, 1, 5), p = q(this.config.shrimp_count, 1, 3), m = G.filter((e) => !!this.entityId(e)).length, h = G.filter((e) => !!this.entityId(e) && this.accessory(e).show_control !== !1), g = this.resolvedControlsPosition(h), _ = this.inlineControls(h, g), ee = this.controlsAreIconOnly(h) ? "icons-only" : "", v = Object.fromEntries(G.map((e) => [e, (e === "light" || !!this.entityId(e)) && this.accessory(e).show_in_illustration !== !1])), y = {
			lightOn: e,
			filterOn: t,
			co2On: n,
			showFilter: r,
			showCo2: i,
			showFish: this.config.show_fish !== !1,
			showSchoolingFish: this.config.show_schooling_fish === !0,
			schoolingFishCount: d,
			schoolingFishColor: this.config.schooling_fish_color ?? "#62c6ca",
			showGoldFish: this.config.show_gold_fish === !0,
			goldFishCount: f,
			backgroundPlantStyle: this.config.background_plants ?? "none",
			midgroundPlantStyle: this.config.midground_plants ?? "none",
			foregroundPlantStyle: this.config.foreground_plants ?? "none",
			carpetPlantStyle: this.config.carpet_plants ?? "none",
			rockStyle: c,
			woodStyle: l,
			showShrimp: this.config.show_shrimp === !0,
			fishCount: u,
			fishColors: this.fishColors,
			shrimpCount: p,
			shrimpColors: this.shrimpColors,
			showBetta: this.config.show_betta === !0,
			bettaColor: this.config.betta_color ?? "#d24f62",
			tankShape: a,
			substrateType: o,
			substrateColor: s,
			showAccessories: v
		};
		return M`<ha-card>
      ${this.config.show_title === !1 ? F : M`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${m}/10 accessories connected</span></header>`}
      <div class="content controls-${g}">
        <div class="scene">${this.renderScene(y)}</div>
        <div class="controls ${ee}">
          ${_ ? h.map((e) => this.renderControl(e)) : h.length ? M`
            <button class="more-controls" @click=${this.openControlsDialog}>Accessories (${h.length})</button>` : F}
          ${m === 0 ? M`<p class="missing">Choose accessory entities in the card editor.</p>` : F}
        </div>
      </div>
      ${_ || h.length === 0 ? F : M`<dialog aria-labelledby="accessories-title" @click=${(e) => {
			e.target === e.currentTarget && this.closeControlsDialog();
		}}>
        <div class="dialog-header"><h3 id="accessories-title">Accessories</h3><button aria-label="Close" @click=${this.closeControlsDialog}>×</button></div>
        <div class="dialog-controls">${h.map((e) => this.renderControl(e, !0))}</div>
      </dialog>`}
    </ha-card>`;
	}
};
U([rn({ attribute: !1 })], Q.prototype, "hass", void 0), U([H()], Q.prototype, "config", void 0), U([H()], Q.prototype, "cardWidth", void 0), U([H()], Q.prototype, "cardHeight", void 0), Q = U([en("planted-aquarium-card")], Q);
var $ = class extends V {
	constructor(...e) {
		super(...e), this.config = { entities: {} };
	}
	static {
		this.styles = o`
    :host { display: block; color: var(--primary-text-color); }
    .editor { display: grid; gap: 12px; }
    .section { display: grid; gap: 10px; min-width: 0; margin: 0; padding: 12px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .section legend { padding: 0 6px; color: var(--primary-text-color); font-size: .92rem; font-weight: 650; }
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
    details:not(.section) { display: grid; gap: 10px; min-width: 0; padding: 8px 0; border-top: 1px solid var(--divider-color); }
    summary { overflow: hidden; color: var(--primary-text-color); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
    .section > summary { padding: 0 6px; }
  `;
	}
	setConfig(e) {
		this.config = {
			...e,
			entities: { ...e.entities },
			accessories: { ...e.accessories }
		};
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
			"substrate-type": rr(this.config),
			"rocks-stones": this.config.rocks_stones ?? "none",
			driftwood: this.config.driftwood ?? "none",
			"background-plants": this.config.background_plants ?? "none",
			"midground-plants": this.config.midground_plants ?? "none",
			"foreground-plants": this.config.foreground_plants ?? "none",
			"carpet-plants": this.config.carpet_plants ?? "none",
			"schooling-fish-count": String(q(this.config.schooling_fish_count, 5, 10)),
			"gold-fish-count": String(q(this.config.gold_fish_count, 1, 5))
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
      </details>
      <details class="section"><summary>Substrate</summary>
        <div class="field"><label for="substrate-type">Substrate</label>
          <select id="substrate-type" @change=${this.updateSubstrateType}>
            ${K.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="substrate-color">Color</label>
          <input id="substrate-color" class="color-input" type="color" .value=${ir(this.config)} @input=${(e) => this.updateColor("substrate_color", e)}></div>
      </details>
      <details class="section"><summary>Hardscape</summary>
        <div class="field"><label for="rocks-stones">Rocks and Stones</label>
          <select id="rocks-stones" @change=${this.updateRockStyle}>
            ${un.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="driftwood">Wood</label>
          <select id="driftwood" @change=${this.updateWoodStyle}>
            ${dn.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
      </details>
      <details class="section"><summary>Softscape</summary>
        <div class="field"><label for="background-plants">Background Plants</label>
          <select id="background-plants" @change=${(e) => this.updatePlantStyle("background_plants", e)}>
            ${on.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="midground-plants">Midground Plants</label>
          <select id="midground-plants" @change=${(e) => this.updatePlantStyle("midground_plants", e)}>
            ${sn.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="foreground-plants">Foreground Plants</label>
          <select id="foreground-plants" @change=${(e) => this.updatePlantStyle("foreground_plants", e)}>
            ${cn.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
        <div class="field"><label for="carpet-plants">Carpet Plants</label>
          <select id="carpet-plants" @change=${(e) => this.updatePlantStyle("carpet_plants", e)}>
            ${ln.map(({ value: e, label: t }) => M`<option value=${e}>${t}</option>`)}
          </select>
        </div>
      </details>
      <details class="section"><summary>Livestock</summary>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_fish !== !1} @change=${(e) => this.updateVisibility("show_fish", e)}>Show fish</label>
        ${this.config.show_fish === !1 ? F : M`
          <div class="number-field"><label for="fish-count">Number of fish</label>
            <select id="fish-count" class="number-input" .value=${String(q(this.config.fish_count, 2, 5))} @change=${(e) => this.updateCount("fish_count", e)}>
              <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
            </select>
          </div>`}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_schooling_fish === !0} @change=${(e) => this.updateVisibility("show_schooling_fish", e)}>Show schooling fish</label>
        ${this.config.show_schooling_fish === !0 ? M`
          <div class="number-field"><label for="schooling-fish-count">Number of schooling fish</label>
            <select id="schooling-fish-count" class="number-input" @change=${(e) => this.updateCount("schooling_fish_count", e)}>
              ${Array.from({ length: 10 }, (e, t) => M`<option value=${t + 1}>${t + 1}</option>`)}
            </select>
          </div>
          <div class="field"><label for="schooling-fish-color">Schooling fish color</label>
            <input id="schooling-fish-color" class="color-input" type="color" .value=${this.config.schooling_fish_color ?? "#62c6ca"} @input=${(e) => this.updateColor("schooling_fish_color", e)}></div>` : F}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_betta === !0} @change=${(e) => this.updateVisibility("show_betta", e)}>Show betta</label>
        ${this.config.show_betta === !0 ? M`<div class="field"><label for="betta-color">Betta color</label>
          <input id="betta-color" class="color-input" type="color" .value=${this.config.betta_color ?? "#d24f62"} @input=${(e) => this.updateColor("betta_color", e)}></div>` : F}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_shrimp === !0} @change=${(e) => this.updateVisibility("show_shrimp", e)}>Show cherry shrimp</label>
        ${this.config.show_shrimp === !0 ? M`<div class="number-field"><label for="shrimp-count">Number of shrimp</label>
          <select id="shrimp-count" class="number-input" .value=${String(q(this.config.shrimp_count, 1, 3))} @change=${(e) => this.updateCount("shrimp_count", e)}>
            <option value="1">1</option><option value="2">2</option><option value="3">3</option>
          </select>
        </div>` : F}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_gold_fish === !0} @change=${(e) => this.updateVisibility("show_gold_fish", e)}>Show goldfish</label>
        ${this.config.show_gold_fish === !0 ? M`<div class="number-field"><label for="gold-fish-count">Number of goldfish</label>
          <select id="gold-fish-count" class="number-input" @change=${(e) => this.updateCount("gold_fish_count", e)}>
            ${Array.from({ length: 5 }, (e, t) => M`<option value=${t + 1}>${t + 1}</option>`)}
          </select>
        </div>` : F}
      </details>
      <details class="section"><summary>Equipment</summary>
        ${G.map((e) => {
			let t = this.config.accessories?.[e] ?? {}, n = t.entity || this.config.entities?.[e] || "", r = n.startsWith("binary_sensor."), i = e === "light" ? [
				"switch",
				"input_boolean",
				"light",
				"binary_sensor"
			] : [
				"switch",
				"input_boolean",
				"binary_sensor"
			];
			return M`<details>
            <summary>${W[e]}${n ? `: ${n}` : ""}</summary>
            <div class="field"><label>${W[e]} entity</label>
              <ha-entity-picker .hass=${this.hass} .value=${n}
                .includeDomains=${i}
                @value-changed=${(t) => this.updateAccessoryEntity(e, t)}></ha-entity-picker>
            </div>
            ${n ? M`
              <div class="field"><label>Name</label><input .value=${t.name ?? W[e]} @input=${(t) => this.updateAccessoryName(e, t)}></div>
              <div class="field"><label>Icon</label><ha-icon-picker .hass=${this.hass} .value=${t.icon ?? an[e]}
                @value-changed=${(t) => this.updateAccessoryIcon(e, t)}></ha-icon-picker></div>
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_icon !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_icon", t)}>Show icon</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_name !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_name", t)}>Show name</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_in_illustration !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_in_illustration", t)}>Show in aquarium illustration</label>
              ${e === "powerhead" || e === "wavemaker" ? M`
                <div class="field"><label>Illustration side</label>
                  <select .value=${t.illustration_side ?? (e === "powerhead" ? "left" : "right")}
                    @change=${(t) => this.updateAccessory(e, "illustration_side", t.currentTarget.value)}>
                    <option value="left">Left</option><option value="right">Right</option>
                  </select>
                </div>
                <div class="field"><label>Illustration size</label>
                  <select .value=${t.illustration_size ?? "large"}
                    @change=${(t) => this.updateAccessory(e, "illustration_size", t.currentTarget.value)}>
                    <option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option>
                  </select>
                </div>` : F}
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_control !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_control", t)}>Show control</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${r || t.view_only === !0} ?disabled=${r}
                @change=${(t) => this.updateAccessoryToggle(e, "view_only", t)}>Display as view only</label>
            ` : F}
          </details>`;
		})}
      </details>
    </div>`;
	}
};
U([rn({ attribute: !1 })], $.prototype, "hass", void 0), U([H()], $.prototype, "config", void 0), $ = U([en("planted-aquarium-card-editor")], $), window.customCards = window.customCards || [], window.customCards.push({
	type: "planted-aquarium-card",
	name: "Planted Aquarium",
	description: "Illustrated planted aquarium with Light, Filter, and CO₂ switch controls.",
	preview: !0
});
