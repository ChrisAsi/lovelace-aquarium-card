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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, re = f.trustedTypes, ie = re ? re.emptyScript : "", ae = f.reactiveElementPolyfillSupport, p = (e, t) => e, m = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ie : null;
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
}, h = (e, t) => !l(e, t), g = {
	attribute: !0,
	type: String,
	converter: m,
	reflect: !1,
	useDefault: !1,
	hasChanged: h
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = g) {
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
		return this.elementProperties.get(e) ?? g;
	}
	static _$Ei() {
		if (this.hasOwnProperty(p("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(p("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(p("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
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
			let i = (n.converter?.toAttribute === void 0 ? m : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? m : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? h)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[p("elementProperties")] = /* @__PURE__ */ new Map(), _[p("finalized")] = /* @__PURE__ */ new Map(), ae?.({ ReactiveElement: _ }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var v = globalThis, y = (e) => e, b = v.trustedTypes, x = b ? b.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, S = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, oe = "?" + C, se = `<${oe}>`, w = document, T = () => w.createComment(""), E = (e) => e === null || typeof e != "object" && typeof e != "function", D = Array.isArray, ce = (e) => D(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", k = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, A = /-->/g, j = />/g, M = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), N = /'/g, le = /"/g, P = /^(?:script|style|textarea|title)$/i, F = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), I = Symbol.for("lit-noChange"), L = Symbol.for("lit-nothing"), R = /* @__PURE__ */ new WeakMap(), z = w.createTreeWalker(w, 129);
function B(e, t) {
	if (!D(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return x === void 0 ? t : x.createHTML(t);
}
var ue = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = k;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === k ? c[1] === "!--" ? o = A : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = M) : (P.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = M) : o = j : o === M ? c[0] === ">" ? (o = i ?? k, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? M : c[3] === "\"" ? le : N) : o === le || o === N ? o = M : o === A || o === j ? o = k : (o = M, i = void 0);
		let d = o === M && e[t + 1].startsWith("/>") ? " " : "";
		a += o === k ? n + se : l >= 0 ? (r.push(s), n.slice(0, l) + S + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [B(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, V = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ue(t, n);
		if (this.el = e.createElement(l, r), z.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = z.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(S)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? et : r[1] === "?" ? tt : r[1] === "@" ? nt : W
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (P.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = b ? b.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], T()), z.nextNode(), c.push({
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
function H(e, t, n = e, r) {
	if (t === I) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = E(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = H(e, i._$AS(e, t.values), i, r)), t;
}
var de = class {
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
		z.currentNode = r;
		let i = z.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new U(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new rt(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = z.nextNode(), a++);
		}
		return z.currentNode = w, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, U = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = L, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = H(this, e, t), E(e) ? e === L || e == null || e === "" ? (this._$AH !== L && this._$AR(), this._$AH = L) : e !== this._$AH && e !== I && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ce(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== L && E(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = V.createElement(B(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new de(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = R.get(e.strings);
		return t === void 0 && R.set(e.strings, t = new V(e)), t;
	}
	k(t) {
		D(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(T()), this.O(T()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = y(e).nextSibling;
			y(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, W = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = L, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = L;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = H(this, e, t, 0), (a = !E(e) || e !== this._$AH && e !== I) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = H(this, r[n + o], t, o)) === I && (s = this._$AH[o]), a ||= !E(s) || s !== this._$AH[o], s === L ? e = L : e !== L && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === L ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, et = class extends W {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === L ? void 0 : e;
	}
}, tt = class extends W {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== L);
	}
}, nt = class extends W {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = H(this, e, t, 0) ?? L) === I) return;
		let n = this._$AH, r = e === L && n !== L || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== L && (n === L || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, rt = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		H(this, e);
	}
};
(0, v.litHtmlPolyfillSupport)?.(V, U), (v.litHtmlVersions ??= []).push("3.3.3");
var it = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new U(t.insertBefore(T(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, G = globalThis, K = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = it(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return I;
	}
};
K._$litElement$ = !0, K.finalized = !0, G.litElementHydrateSupport?.({ LitElement: K }), (0, G.litElementPolyfillSupport)?.({ LitElement: K }), (G.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var q = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, at = {
	attribute: !0,
	type: String,
	converter: m,
	reflect: !1,
	hasChanged: h
}, ot = (e = at, t, n) => {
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
function J(e) {
	return (t, n) => typeof n == "object" ? ot(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function Y(e) {
	return J({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function X(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/aquarium-card.ts
var Z = {
	light: "Light",
	filter: "Filter",
	co2: "CO₂"
}, Q = class extends K {
	static getStubConfig() {
		return {
			name: "Planted aquarium",
			show_title: !0,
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
    .substrate { fill: var(--sand); }
    .substrate-shadow { fill: #a68d62; opacity: .38; }
    .plant-back { fill: var(--leaf); stroke: #285d43; stroke-width: 1.4; }
    .plant-mid { fill: var(--leaf-light); stroke: #477a50; stroke-width: 1.3; }
    .plant-vein { fill: none; stroke: #bad17b; stroke-width: 1.3; opacity: .82; }
    .stem { fill: none; stroke: #6a9857; stroke-width: 3; }
    .rock { fill: #756d60; stroke: #574f46; stroke-width: 2; }
    .rock-highlight { fill: #9c927d; opacity: .75; }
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
    .fish-body { fill: #e6a354; stroke: #765538; stroke-width: 1.5; }
    .fish-body-two { fill: #88c7bb; stroke: #416d68; stroke-width: 1.5; }
    .fish-tail { fill: #cf7754; stroke: #765538; stroke-width: 1.3; transform-box: fill-box; transform-origin: 100% 50%; animation: tail-wag .65s ease-in-out infinite alternate; }
    .fish-tail-two { fill: #e1bd68; stroke: #6b6549; }
    .fish-fin { fill: #f2ca78; stroke: #765538; stroke-width: 1; }
    .fish-fin-two { fill: #c9a65a; stroke: #416d68; }
    .fish-stripe { fill: none; stroke: #fff0c8; stroke-width: 2; opacity: .8; }
    .fish-eye { fill: #182b28; stroke: #fff; stroke-width: 1; }
    .filter-spray { fill: none; stroke: #d4fff0; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 2 7; animation: flow 1.2s linear infinite; }
    .filter-off .filter-spray { opacity: .15; animation: none; }
    .co2-off .bubble { opacity: .15; animation-play-state: paused; }
    .content { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; min-height: 0; }
    .controls { display: grid; flex: 0 0 auto; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; padding: 10px 18px 18px; }
    .content.controls-right { display: grid; grid-template-columns: minmax(0, 1fr) minmax(128px, .38fr); grid-template-rows: minmax(0, 1fr); align-items: stretch; gap: 0; padding: 2px 12px 12px; }
    .content.controls-right .scene { width: 100%; height: 100%; min-width: 0; overflow: hidden; padding: 0; }
    .content.controls-right .scene svg { width: auto; height: 100%; max-width: 100%; max-height: 100%; }
    .content.controls-right .controls { align-self: center; height: max-content; grid-template-columns: minmax(0, 1fr); align-content: center; gap: 6px; padding: 0 0 0 10px; }
    .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 40px; box-sizing: border-box; padding: 4px 8px; }
    .content.controls-right .control-label span { display: none; }
    .content.controls-right button[role="switch"] { align-self: center; }
    .control { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; padding: 10px 12px; border: 1px solid var(--divider-color, #d5ddd3); border-radius: 8px; background: var(--secondary-background-color, #fff); }
    .control-label { display: grid; min-width: 0; gap: 2px; }
    .control-label strong { font-size: .86rem; }
    .control-label span { color: var(--secondary-text-color, #61746d); font-size: .7rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    button[role="switch"] { position: relative; display: block; flex: 0 0 42px; width: 42px; min-width: 42px; max-width: 42px; height: 24px; min-height: 24px; max-height: 24px; box-sizing: border-box; padding: 0; border: 0; border-radius: 99px; appearance: none; background: var(--control-off); cursor: pointer; line-height: 0; transition: background .2s ease; }
    button[role="switch"]::after { position: absolute; top: 3px; left: 3px; width: 18px; min-width: 18px; max-width: 18px; height: 18px; min-height: 18px; max-height: 18px; box-sizing: border-box; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 22%); content: ""; transition: transform .2s ease; }
    button[role="switch"][aria-checked="true"] { background: #668f52; }
    button[role="switch"][aria-checked="true"]::after { transform: translateX(18px); }
    button[role="switch"]:focus-visible { outline: 2px solid var(--primary-color, #29776a); outline-offset: 3px; }
    button[role="switch"]:disabled { cursor: not-allowed; opacity: .48; }
    .missing { grid-column: 1 / -1; margin: 0; color: var(--secondary-text-color, #61746d); font-size: .8rem; text-align: center; }
    @keyframes rise { from { transform: translateY(8px); opacity: .35; } to { transform: translateY(-20px); opacity: .9; } }
    @keyframes flow { to { stroke-dashoffset: -28; } }
    @keyframes swim {
      0% { transform: translateX(-22px) scaleX(1); }
      44% { transform: translateX(22px) scaleX(1); }
      50% { transform: translateX(22px) scaleX(-1); }
      94% { transform: translateX(-22px) scaleX(-1); }
      100% { transform: translateX(-22px) scaleX(1); }
    }
    @keyframes tail-wag { to { transform: rotate(12deg); } }
    @container (max-width: 440px) {
      .header { padding: 16px 16px 2px; }
      .scene { padding-inline: 5px; }
      .controls { gap: 7px; padding: 8px 12px 14px; }
      .content.controls-right { grid-template-columns: minmax(0, 1fr) minmax(108px, .46fr); padding: 2px 8px 10px; }
      .content.controls-right .controls { align-self: center; height: max-content; gap: 4px; padding-left: 8px; }
      .content.controls-right .control { display: grid; grid-template-columns: minmax(0, 1fr) 42px; align-items: center; min-height: 36px; padding: 3px 6px; }
      .control { flex-direction: column; align-items: flex-start; padding: 9px; }
      .control-label span { display: none; }
      button[role="switch"] { align-self: flex-end; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    }
  `;
	}
	setConfig(e) {
		if (!e || typeof e != "object") throw Error("Invalid aquarium card configuration");
		this.config = e;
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
		let t = this.config?.entities?.[e];
		return t ? this.hass?.states[t] : void 0;
	}
	async toggle(e) {
		let t = this.config?.entities?.[e], n = this.entity(e)?.state;
		t && this.hass && await this.hass.callService("switch", n === "on" ? "turn_off" : "turn_on", { entity_id: t });
	}
	renderSwitch(e) {
		if (!this.config?.entities?.[e]) return L;
		let t = this.entity(e), n = t?.state === "on", r = !t || ["unknown", "unavailable"].includes(t.state) ? "Unavailable" : n ? "On" : "Off";
		return F`<div class="control">
      <div class="control-label"><strong>${Z[e]}</strong><span>${t?.attributes.friendly_name ?? r}</span></div>
      <button role="switch" aria-label="${Z[e]}: ${r}" aria-checked=${n ? "true" : "false"}
        @click=${() => this.toggle(e)}></button>
    </div>`;
	}
	renderScene(e, t, n, r, i) {
		return F`<svg class="${e ? "" : "light-off"} ${t ? "" : "filter-off"} ${n ? "" : "co2-off"}"
      viewBox="0 0 760 390" role="img" aria-label="Planted aquarium with two fish, ${r ? "a filter, " : ""}${i ? "CO₂ equipment, " : ""}plants, and stones">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water-top)"/><stop offset="1" stop-color="var(--water-bottom)"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <clipPath id="tank-interior-clip"><rect x="247" y="68" width="393" height="265" rx="5"/></clipPath>
      </defs>
      <ellipse cx="405" cy="354" rx="312" ry="19" fill="#273f37" opacity=".13"/>
      <g class="${i ? "" : "equipment-hidden"}" aria-hidden="true">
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
      <rect x="240" y="61" width="407" height="279" rx="9" class="tank-outline"/>
      <rect x="247" y="68" width="393" height="265" rx="5" class="water"/>
      <g class="${r ? "" : "equipment-hidden"}" aria-hidden="true">
        <rect x="251" y="42" width="43" height="23" rx="4" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M258 59v18h14v-8h23v10h-31v-13h-12V59z" fill="#536f64" stroke="#344e46" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <g class="tank-interior">
      <g class="${r ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="filter-spray" d="M293 79q20 3 34 14t18 8"/>
        <circle cx="304" cy="84" r="1.7" fill="#effff7"/><circle cx="315" cy="90" r="1.5" fill="#effff7"/><circle cx="326" cy="98" r="1.8" fill="#effff7"/>
      </g>
      <path class="waterline" d="M249 104q39-5 78 0t78 0t78 0t78 0t79 0"/>
      <path class="glass-glint" d="M255 83v199"/>
      <path d="M635 82v222" stroke="url(#glass)" stroke-width="22"/>
      <path class="substrate" d="M248 300q45-13 94 0t96-1t92 2t110-4v37H248z"/>
      <path class="substrate-shadow" d="M248 321q73-10 143 1t127 0t122-7v18H248z"/>
      <g aria-hidden="true">
        <path class="stem" d="M340 302q-7-104-1-177m0 176q31-105 49-164m-48 162q-34-97-55-148m192 150q-6-114 9-185m-11 184q34-99 54-147m-52 146q-42-85-59-131m153 132q-9-98 17-153m-17 153q28-78 50-111"/>
        <path class="plant-back" d="M340 146q-26-26-17-55 23 12 19 43 2-36 24-51 9 30-23 60m45 17q-7-38 17-55 8 28-14 56 24-35 47-31-7 32-48 43m-120-39q-5-35-32-43-5 29 28 48-31-23-50-14 11 27 55 31m155-62q-4-36 21-53 12 29-19 55 26-28 48-19-11 28-49 39m108 65q3-36 30-45 3 30-27 50 31-24 50-13-14 29-54 31m54 31q2-36 25-46 6 29-22 52 28-26 48-18-11 29-51 36"/>
        <path class="plant-mid" d="M339 237q-27-23-18-48 24 11 20 38 6-29 26-36 4 25-25 43m153-23q-23-26-10-49 21 15 13 40 11-27 32-29-1 25-32 37m-207 3q-25-20-20-42 23 8 24 32 2-27 21-39 9 23-19 47m280 49q-18-23-6-43 18 13 11 35 9-24 29-25-1 23-29 34"/>
        <path class="plant-vein" d="M339 293l1-144m46 144 3-125m101 123 9-164m-199 163-35-107m277 107 34-82"/>
        <path class="plant-back" d="M279 299q-9-23-34-16 7 22 32 20-25 2-34 20 24 9 39-12 9 17 31 16-2-26-32-28m236 4q-5-22-29-23 3 22 27 27-25-4-37 14 21 13 40-6 7 18 29 21 3-25-25-33"/>
      </g>
      <g aria-hidden="true">
        <path class="rock" d="M275 301q8-30 34-35 24 4 32 34l-8 13h-51z"/>
        <path class="rock-highlight" d="M285 291q10-19 23-18 12 2 17 15-17-8-40 3"/>
        <path class="rock" d="M377 306q3-22 24-28 19 3 25 28l-8 9h-35z"/>
        <path class="rock-highlight" d="M385 296q6-13 17-12 10 2 15 12-15-6-32 0"/>
        <path class="rock" d="M481 307q8-34 37-41 27 8 31 40l-8 10h-52z"/>
        <path class="rock-highlight" d="M491 294q11-20 27-19 13 4 20 17-23-9-47 2"/>
        <path class="rock" d="M574 310q5-24 25-29 21 5 25 29l-7 7h-37z"/>
        <path class="rock-highlight" d="M584 300q7-14 17-14 12 4 16 13-16-5-33 1"/>
      </g>
      <g class="fish-school" aria-hidden="true">
        <g transform="translate(420 185)"><g class="fish fish-one">
          <path class="fish-tail" d="M-16 0l-13-10v20z"/>
          <ellipse class="fish-body" cx="0" cy="0" rx="19" ry="10"/>
          <path class="fish-fin" d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z"/>
          <path class="fish-stripe" d="M2-8q-5 8 0 16"/>
          <circle class="fish-eye" cx="12" cy="-2" r="1.8"/>
        </g></g>
        <g transform="translate(526 224)"><g class="fish fish-two">
          <path class="fish-tail fish-tail-two" d="M-14 0l-11-8v16z"/>
          <ellipse class="fish-body fish-body-two" cx="0" cy="0" rx="16" ry="8"/>
          <path class="fish-fin fish-fin-two" d="M-4-6q3-8 11-8l2 9zM-2 6q4 7 10 5l-3-8z"/>
          <path class="fish-stripe" d="M2-6q-4 6 0 12"/>
          <circle class="fish-eye" cx="10" cy="-2" r="1.5"/>
        </g></g>
      </g>
      <g class="${i ? "" : "equipment-hidden"}" aria-hidden="true">
      <path class="hose" d="M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h280q12 0 12-12v-67"/>
      <path class="hose-highlight" d="M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h278q10 0 10-10v-66"/>
      <circle cx="630" cy="232" r="6" fill="#d9e3d6" stroke="#5a7668" stroke-width="2"/>
      <path class="diffuser" d="M602 226v20q0 5 5 5h5q5 0 5-5v-20"/>
      <rect class="diffuser-stone" x="599" y="220" width="23" height="10" rx="5"/>
      <circle class="bubble" cx="604" cy="211" r="3"/><circle class="bubble" cx="590" cy="199" r="4"/><circle class="bubble" cx="610" cy="185" r="2.5"/>
      <circle class="bubble" cx="595" cy="169" r="3"/><circle class="bubble" cx="607" cy="153" r="2.5"/>
      </g>
      </g>
      <path d="M240 339h407" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M249 344v9m389-9v9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
	}
	render() {
		if (!this.config || !this.hass) return L;
		let e = !this.config.entities?.light || this.entity("light")?.state === "on", t = this.entity("filter")?.state === "on", n = this.entity("co2")?.state === "on", r = !!this.config.entities?.filter, i = !!this.config.entities?.co2, a = Object.values(this.config.entities ?? {}).filter(Boolean).length, o = this.config.controls_position === "right" ? "right" : "bottom";
		return F`<ha-card>
      ${this.config.show_title === !1 ? L : F`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${a}/3 systems connected</span></header>`}
      <div class="content controls-${o}">
        <div class="scene">${this.renderScene(e, t, n, r, i)}</div>
        <div class="controls">${[
			"light",
			"filter",
			"co2"
		].map((e) => this.renderSwitch(e))}
          ${a === 0 ? F`<p class="missing">Choose your switch entities in the card editor.</p>` : L}
        </div>
      </div>
    </ha-card>`;
	}
};
X([J({ attribute: !1 })], Q.prototype, "hass", void 0), X([Y()], Q.prototype, "config", void 0), Q = X([q("planted-aquarium-card")], Q);
var $ = class extends K {
	constructor(...e) {
		super(...e), this.config = { entities: {} };
	}
	static {
		this.styles = o`
    :host { display: block; color: var(--primary-text-color); }
    .editor { display: grid; gap: 14px; }
    .field { display: grid; gap: 6px; }
    label { color: var(--primary-text-color); font-size: .88rem; font-weight: 550; }
    input, select { box-sizing: border-box; width: 100%; min-height: 40px; padding: 8px 10px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; }
    .checkbox-field { display: flex; align-items: center; gap: 9px; }
    .checkbox-field input { width: 18px; min-height: 18px; height: 18px; margin: 0; accent-color: var(--primary-color); }
    .checkbox-field { min-height: 40px; }
    ha-entity-picker { display: block; }
  `;
	}
	setConfig(e) {
		this.config = {
			...e,
			entities: { ...e.entities }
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
	updateEntity(e, t) {
		this.fireConfig({
			...this.config,
			entities: {
				...this.config.entities,
				[e]: t.detail.value
			}
		});
	}
	render() {
		return F`<div class="editor">
      <div class="field"><label for="name">Card title</label><input id="name" .value=${this.config.name ?? "Planted aquarium"} @input=${this.updateName}></div>
      <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_title !== !1} @change=${this.updateShowTitle}>Show card title</label>
      <div class="field"><label for="controls-position">Controls position</label>
        <select id="controls-position" .value=${this.config.controls_position ?? "bottom"} @change=${this.updateControlsPosition}>
          <option value="bottom">Bottom</option><option value="right">Right side</option>
        </select>
      </div>
      ${[
			"light",
			"filter",
			"co2"
		].map((e) => F`
        <div class="field"><label>${Z[e]} switch</label>
          <ha-entity-picker .hass=${this.hass} .value=${this.config.entities?.[e] ?? ""}
            .includeDomains=${["switch"]} allow-custom-entity
            @value-changed=${(t) => this.updateEntity(e, t)}></ha-entity-picker>
        </div>`)}
    </div>`;
	}
};
X([J({ attribute: !1 })], $.prototype, "hass", void 0), X([Y()], $.prototype, "config", void 0), $ = X([q("planted-aquarium-card-editor")], $), window.customCards = window.customCards || [], window.customCards.push({
	type: "planted-aquarium-card",
	name: "Planted Aquarium",
	description: "Illustrated planted aquarium with Light, Filter, and CO₂ switch controls.",
	preview: !0
});
