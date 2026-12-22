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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: f, getPrototypeOf: p } = Object, m = globalThis, h = m.trustedTypes, g = h ? h.emptyScript : "", _ = m.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? g : null;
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
}, b = (e, t) => !l(e, t), te = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), m.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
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
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = p(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...ee(e), ...f(e)];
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
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? b)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[v("elementProperties")] = /* @__PURE__ */ new Map(), x[v("finalized")] = /* @__PURE__ */ new Map(), _?.({ ReactiveElement: x }), (m.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var S = globalThis, ne = (e) => e, C = S.trustedTypes, re = C ? C.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ie = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, ae = "?" + w, oe = `<${ae}>`, T = document, E = () => T.createComment(""), D = (e) => e === null || typeof e != "object" && typeof e != "function", O = Array.isArray, se = (e) => O(e) || typeof e?.[Symbol.iterator] == "function", k = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, j = /-->/g, M = />/g, N = RegExp(`>|${k}(?:([^\\s"'>=/]+)(${k}*=${k}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), P = /'/g, ce = /"/g, F = /^(?:script|style|textarea|title)$/i, le = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), I = le(1), L = le(2), R = Symbol.for("lit-noChange"), z = Symbol.for("lit-nothing"), B = /* @__PURE__ */ new WeakMap(), V = T.createTreeWalker(T, 129);
function H(e, t) {
	if (!O(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return re === void 0 ? t : re.createHTML(t);
}
var ue = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = j : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = N) : (F.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = N) : o = M : o === N ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? N : c[3] === "\"" ? ce : P) : o === ce || o === P ? o = N : o === j || o === M ? o = A : (o = N, i = void 0);
		let d = o === N && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + oe : l >= 0 ? (r.push(s), n.slice(0, l) + ie + n.slice(l) + w + d) : n + w + (l === -2 ? t : d);
	}
	return [H(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, U = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ue(t, n);
		if (this.el = e.createElement(l, r), V.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = V.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ie)) {
					let t = u[o++], n = i.getAttribute(e).split(w), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? et : r[1] === "?" ? tt : r[1] === "@" ? nt : K
					}), i.removeAttribute(e);
				} else e.startsWith(w) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (F.test(i.tagName)) {
					let e = i.textContent.split(w), t = e.length - 1;
					if (t > 0) {
						i.textContent = C ? C.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], E()), V.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], E());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ae) c.push({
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
		let n = T.createElement("template");
		return n.innerHTML = e, n;
	}
};
function W(e, t, n = e, r) {
	if (t === R) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = D(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = W(e, i._$AS(e, t.values), i, r)), t;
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? T).importNode(t, !0);
		V.currentNode = r;
		let i = V.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new G(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new rt(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = V.nextNode(), a++);
		}
		return V.currentNode = T, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, G = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = z, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = W(this, e, t), D(e) ? e === z || e == null || e === "" ? (this._$AH !== z && this._$AR(), this._$AH = z) : e !== this._$AH && e !== R && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== z && D(this._$AH) ? this._$AA.nextSibling.data = e : this.T(T.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = U.createElement(H(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new de(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = B.get(e.strings);
		return t === void 0 && B.set(e.strings, t = new U(e)), t;
	}
	k(t) {
		O(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(E()), this.O(E()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ne(e).nextSibling;
			ne(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, K = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = z, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = z;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = W(this, e, t, 0), (a = !D(e) || e !== this._$AH && e !== R) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = W(this, r[n + o], t, o)) === R && (s = this._$AH[o]), a ||= !D(s) || s !== this._$AH[o], s === z ? e = z : e !== z && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, et = class extends K {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === z ? void 0 : e;
	}
}, tt = class extends K {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== z);
	}
}, nt = class extends K {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = W(this, e, t, 0) ?? z) === R) return;
		let n = this._$AH, r = e === z && n !== z || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== z && (n === z || r);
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
		W(this, e);
	}
};
(0, S.litHtmlPolyfillSupport)?.(U, G), (S.litHtmlVersions ??= []).push("3.3.3");
var it = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new G(t.insertBefore(E(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, at = globalThis, q = class extends x {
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
		return R;
	}
};
q._$litElement$ = !0, q.finalized = !0, at.litElementHydrateSupport?.({ LitElement: q }), (0, at.litElementPolyfillSupport)?.({ LitElement: q }), (at.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var ot = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, st = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	hasChanged: b
}, ct = (e = st, t, n) => {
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
function lt(e) {
	return (t, n) => typeof n == "object" ? ct(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function J(e) {
	return lt({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function Y(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/aquarium-card.ts
var X = {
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
}, Z = Object.keys(X), ut = {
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
}, dt = [
	"#e6a354",
	"#65b9a2",
	"#e17f5f",
	"#d8c65c",
	"#8a9bda",
	"#ef91a8"
], en = [
	"#d84e4e",
	"#ed7a42",
	"#d84e83",
	"#bb5540"
], tn = {
	gravel: "#867761",
	sand: "#d3bb88",
	soil: "#563c2d",
	none: "#867761"
};
function Q(e, t, n) {
	return Number.isFinite(e) ? Math.min(n, Math.max(1, Math.floor(e))) : t;
}
function nn(e) {
	return e === "few" ? 2 : e === "some" ? 4 : e === "many" ? 6 : 0;
}
function rn(e) {
	return [
		"gravel",
		"sand",
		"soil",
		"none"
	].includes(e.substrate_type ?? "") ? e.substrate_type : e.show_substrate === !1 ? "none" : e.show_gravel === !0 ? "gravel" : e.show_sand === !0 ? "sand" : "gravel";
}
function an(e, t) {
	return e.substrate_color ?? (t === "sand" ? e.sand_color : t === "gravel" ? e.gravel_color : void 0) ?? tn[t];
}
var $ = class extends q {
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
    .plant-back { fill: var(--leaf); stroke: #285d43; stroke-width: 1.4; }
    .plant-mid { fill: var(--leaf-light); stroke: #477a50; stroke-width: 1.3; }
    .plant-foreground { fill: #5f9955; stroke: #3e7041; stroke-width: 1.3; }
    .plant-carpet { fill: #43885a; stroke: #2f6946; stroke-width: 1.1; }
    .plant-vein { fill: none; stroke: #bad17b; stroke-width: 1.3; opacity: .82; }
    .stem { fill: none; stroke: #6a9857; stroke-width: 3; }
    .rock { fill: #756d60; stroke: #574f46; stroke-width: 2; }
    .rock-highlight { fill: #9c927d; opacity: .75; }
    .coral-branch { fill: none; stroke: #e77e67; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    .coral-tip { fill: none; stroke: #f2ad78; stroke-width: 2.2; stroke-linecap: round; }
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
		this.config = e, this.fishColors = this.randomColors(Q(e.fish_count, 2, 5), dt), this.shrimpColors = this.randomColors(Q(e.shrimp_count, 1, 3), en);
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
		if (!this.entityId(e)) return z;
		let n = this.entity(e), r = n?.state === "on", i = !n || ["unknown", "unavailable"].includes(n.state), a = i ? "Unavailable" : r ? "On" : "Off", o = this.accessory(e), s = o.name?.trim() || X[e], c = t || o.show_icon !== !1, l = t || o.show_name !== !1, u = this.isReadOnly(e);
		return I`<div class="control ${l ? "" : "icon-only"} ${u ? "view-only" : ""} ${!i && !r ? "is-off" : ""}">
      <div class="control-label">
        ${c ? I`<ha-icon .icon=${o.icon || ut[e]} title=${s}></ha-icon>` : z}
        ${l ? I`<div class="control-copy"><strong>${s}</strong>${u ? z : I`<span>${n?.attributes.friendly_name ?? a}</span>`}</div>` : z}
      </div>
      ${u ? I`<span class="control-status" aria-label="${s}: ${a}">${a}</span>` : I`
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
		].includes(e)) return z;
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
			case "heater": return L`<g aria-hidden="true"><rect x="${r + 22}" y="153" width="13" height="104" rx="6" fill="#4b5553" stroke="#d7ded0" stroke-width="2"/><rect x="${r + 26}" y="164" width="5" height="78" rx="2" fill="#e2744c"/><circle cx="${r + 28}" cy="151" r="8" fill="#d5ddd1" stroke="#4b5553" stroke-width="2"/></g>`;
			case "air_pump": return L`<g aria-hidden="true"><rect x="77" y="39" width="66" height="42" rx="8" fill="#536960" stroke="#304b42" stroke-width="2"/><path d="M87 49h26v19H87z" fill="#9fb8a9" stroke="#304b42" stroke-width="2"/><circle cx="129" cy="51" r="4" fill="#d5e18a"/><path d="M110 81v19q0 12 13 12h26q12 0 12 12v146q0 18 18 18h252q14 0 14-14v-13" fill="none" stroke="#526a61" stroke-width="3"/><path d="M${a - 13} 293h26l-4 9h-18z" fill="#657a72" stroke="#344e46" stroke-width="2"/><circle cx="${a - 8}" cy="277" r="3" fill="#effff7"/><circle cx="${a + 1}" cy="265" r="4" fill="#effff7"/><circle cx="${a + 8}" cy="249" r="2.5" fill="#effff7"/></g>`;
			case "powerhead":
			case "wavemaker": {
				let t = e === "powerhead", n = this.accessory(e), a = n.illustration_side ?? (t ? "left" : "right"), o = n.illustration_size ?? "large", s = o === "small" ? .5 : o === "medium" ? .75 : 1, c = `translate(${a === "left" ? r + 2 : i - 2} 198) scale(${a === "left" ? s : -s} ${s}) translate(-10 -198)`;
				return L`<g class="${this.entity(e)?.state === "on" ? "pump-on" : ""}" transform="${c}" aria-hidden="true">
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
			case "uv_sterilizer": return L`<g aria-hidden="true"><rect x="${a + 37}" y="157" width="19" height="113" rx="9" fill="#536a70" stroke="#344e58" stroke-width="2"/><rect x="${a + 43}" y="168" width="7" height="90" rx="3" fill="#b4e6d5" opacity=".9"/><path d="M${a + 36} 169h21m-21 88h21" stroke="#d7e8d8" stroke-width="3"/></g>`;
			case "protein_skimmer": return L`<g aria-hidden="true"><rect x="${r + 49}" y="47" width="51" height="42" rx="7" fill="#506960" stroke="#304b42" stroke-width="2"/><path d="M${r + 57} 47v-9q0-5 5-5h25q5 0 5 5v9M${r + 61} 60h27v19h-27z" fill="#a8c6b5" stroke="#304b42" stroke-width="2"/><circle cx="${r + 74}" cy="71" r="3" fill="#effff7"/><circle cx="${r + 82}" cy="64" r="2.5" fill="#effff7"/><path d="M${r + 99} 68h16v13h-16" fill="none" stroke="#506960" stroke-width="4"/></g>`;
			case "chiller": return L`<g aria-hidden="true"><rect x="${o}" y="191" width="55" height="91" rx="8" fill="#607873" stroke="#344e46" stroke-width="2"/><path d="M${o + 11} 206h33v33h-33z" fill="#a9c5b9" stroke="#344e46" stroke-width="2"/><circle cx="${o + 27}" cy="222" r="10" fill="none" stroke="#4b645c" stroke-width="2"/><path d="M${o + 27} 212v20m-9-10h18m-16-7 14 14m0-14-14 14M${i - 7} 197h10v13h-10m0 64h10v10h-10" fill="none" stroke="#506960" stroke-width="2"/></g>`;
			default: return z;
		}
	}
	renderScene(e) {
		let { lightOn: t, filterOn: n, co2On: r, showFilter: i, showCo2: a, showFish: o, showSchoolingFish: s, schoolingFishCount: c, schoolingFishColor: l, showGoldFish: u, goldFishCount: d, showShrimp: ee, tankShape: f, substrateType: p, substrateColor: m, showBackgroundPlants: h, showMidgroundPlants: g, foregroundPlantDensity: _, carpetPlantDensity: v, hardscapeType: y, hardscapeAmount: b, hardscapeColor: te, fishCount: x, fishColors: S, shrimpCount: ne, shrimpColors: C, showBetta: re, bettaColor: ie, showAccessories: w } = e, ae = f === "bowl" ? "M300 61h287l-8 124q-6 112-66 155H374q-60-43-66-155z" : f === "square" ? "M304 61h279v279H304z" : "M240 61h407v279H240z", oe = f === "bowl" ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z" : f === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z", T = f === "bowl" ? "M307 68h273l-7 113q-6 106-63 152H377q-57-46-63-152z" : f === "square" ? "M310 68h267v265H310z" : "M247 68h393v265H247z", E = (e, t) => /^#[\da-f]{6}$/i.test(e) ? e : t, D = E(m, tn[p]), O = E(te, "#756d60"), se = E(ie, "#d24f62"), k = [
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
		], A = Array.from({ length: o ? x : 0 }, (e, t) => {
			let n = k[t] ?? k[0], r = S[t] ?? dt[t % dt.length], i = t === 3 ? .78 : t === 2 ? .9 : 1;
			return L`<g transform="translate(${n.x} ${n.y}) scale(${i})">
        <g class="fish" style="animation-delay:${t * -3.2}s; animation-duration:${11 + t}s">
          <path d="M-15 0l-14-10v20z" fill="${r}" stroke="#765538" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${r}" stroke="#765538" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${r}" stroke="#765538" stroke-width="1"/>
          <path d="M2-8q-5 8 0 16" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
          <circle cx="12" cy="-2" r="1.8" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), j = [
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
		], M = E(l, "#62c6ca"), N = Array.from({ length: s ? c : 0 }, (e, t) => {
			let [n, r] = j[t] ?? j[0];
			return L`<g transform="translate(${470 + n} ${157 + r}) scale(.58)">
        <g class="schooling-fish">
          <path d="M-15 0l-14-10v20z" fill="${M}" stroke="#315d62" stroke-width="1.3"/>
          <ellipse cx="0" cy="0" rx="19" ry="10" fill="${M}" stroke="#315d62" stroke-width="1.5"/>
          <path d="M-5-8q3-10 13-9l3 11zM-3 7q4 9 12 7l-4-10z" fill="${M}" stroke="#315d62" stroke-width="1"/>
          <circle cx="12" cy="-2" r="1.8" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), P = [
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
		], ce = Array.from({ length: u ? d : 0 }, (e, t) => {
			let n = P[t] ?? P[0], r = t === 4 ? .82 : t === 3 ? .9 : 1;
			return L`<g transform="translate(${n.x} ${n.y}) scale(${r})">
        <g class="gold-fish" style="animation-delay:${t * -2.4}s">
          <path d="M-15 0q-17-19-30-13 3 10 17 15-14 5-17 15 14 7 30-10z" fill="#f49a32" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-16 0q4-17 25-16 18 1 24 16-6 15-25 16Q-12 15-16 0z" fill="#f6ad3b" stroke="#8a4c24" stroke-width="1.5"/>
          <path d="M-5-13q7-15 21-10l13 11q-15-6-27 4zM-6 12q8 14 21 9l11-12q-14 7-26-3z" fill="#f08b2f" stroke="#8a4c24" stroke-width="1.2"/>
          <path d="M-1-8q-5 8 0 16" fill="none" stroke="#ffe0a0" stroke-width="2" opacity=".8"/>
          <circle cx="21" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
        </g>
      </g>`;
		}), F = {
			few: [{
				x: 320,
				scale: 1
			}, {
				x: 500,
				scale: 1
			}],
			some: [
				{
					x: 275,
					scale: 1
				},
				{
					x: 377,
					scale: .78
				},
				{
					x: 481,
					scale: 1.08
				},
				{
					x: 574,
					scale: .78
				}
			],
			many: [
				{
					x: 268,
					scale: .72
				},
				{
					x: 333,
					scale: .8
				},
				{
					x: 398,
					scale: .76
				},
				{
					x: 463,
					scale: .92
				},
				{
					x: 528,
					scale: .8
				},
				{
					x: 583,
					scale: .68
				}
			]
		}, le = (y === "rocks" ? F[b] : []).map(({ x: e, scale: t }) => L`
      <g transform="translate(${e} 321) scale(${t})">
        <path class="rock" style="fill:${O};stroke:#574f46" d="M0 0q8-30 34-35 24 4 32 34l-8 13H7z"/>
        <path class="rock-highlight" style="fill:color-mix(in srgb, ${O} 62%, white)" d="M10-10q10-19 23-18 12 2 17 15-17-8-40 3"/>
      </g>`), R = (y === "coral" ? F[b] : []).map(({ x: e, scale: t }) => L`
      <g transform="translate(${e + 25} 322) scale(${t})">
        <path class="coral-branch" d="M0 0V-29m0 14-13-13m13 5 13-16m-13 1-3-13m3 32 12-10m-12 0-12-9"/>
        <path class="coral-tip" d="M0-29v-7m-13-6 5 5m21-8-5 7m-16-3 5 5m13 7-6 5"/>
      </g>`), B = nn(_), V = Array.from({ length: B }, (e, t) => L`<g transform="translate(${B === 1 ? 440 : 278 + t * (324 / (B - 1))} 319) scale(${t % 2 == 0 ? 1 : .82})" class="plant-foreground">
        <path d="M0 0q-4-25-20-26 0 19 18 30-10-25 8-35 10 20-5 38 16-21 29-10-8 18-30 23z"/>
      </g>`), H = nn(v) * 3, ue = Array.from({ length: H }, (e, t) => L`<g transform="translate(${H === 1 ? 440 : 252 + t * (386 / (H - 1))} 331)" class="plant-carpet">
        <path d="M0 0q-7-8-4-15 8 4 8 11 2-12 9-17 4 10-1 18 11-7 16 0z"/>
      </g>`), U = [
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
		], W = Array.from({ length: ee ? ne : 0 }, (e, t) => {
			let n = U[t] ?? U[0], r = C[t] ?? en[t % en.length];
			return L`<g transform="translate(${n.x} ${n.y})">
        <g class="shrimp-motion" style="animation-delay:${t * -1.7}s">
          <path d="M-18 1l-11-8 3 12 9 4z" fill="${r}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-17 0q1-10 11-13l13 1q8 2 11 10l9 3-8 7q-8 7-22 4l-10-4z" fill="${r}" stroke="#7d3434" stroke-width="1.5"/>
          <path d="M-8-11q5 7 2 17m7-17q5 7 2 17m7-13q4 6 1 12" fill="none" stroke="#ffd4b8" stroke-width="1.5" opacity=".8"/>
          <path d="M-11 7l-7 7m2-8-8 5m18 0-3 8m8-8v8m5-9 4 7m1-10 8 5" fill="none" stroke="#7d3434" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M9-10q12-14 20-13M10-9q13-8 23-8" fill="none" stroke="#7d3434" stroke-width="1" stroke-linecap="round"/>
          <circle cx="8" cy="-10" r="1.7" fill="#241e1b"/>
        </g>
      </g>`;
		}), de = f === "square" ? "translate(64 0)" : "", G = f === "square" ? "translate(-58 0)" : f === "bowl" ? "translate(-150 20)" : "", K = f === "square" ? "M315 83v199" : f === "bowl" ? "M318 83q4 125 50 190" : "M255 83v199", et = f === "square" ? "M572 82v222" : f === "bowl" ? "M570 82q-4 125-50 222" : "M635 82v222", tt = f === "square" ? 304 : f === "bowl" ? 348 : 240, nt = f === "square" ? 279 : f === "bowl" ? 191 : 407, rt = f === "rectangle" ? "M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h280q12 0 12-12v-67" : `M149 135h33q12 0 12 13v13q0 11 12 11h34q14 0 14 14v20q0 12 12 12h26q13 0 13 14v64q0 12 12 12h${f === "square" ? 222 : 130}q12 0 12-12v-67`, it = f === "rectangle" ? "M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h278q10 0 10-10v-66" : `M151 137h29q11 0 11 12v13q0 13 14 13h34q12 0 12 15v20q0 14 14 14h25q12 0 12 12v62q0 12 12 12h${f === "square" ? 220 : 128}q10 0 10-10v-66`;
		return I`<svg class="${t ? "" : "light-off"} ${n ? "" : "filter-off"} ${r ? "" : "co2-off"}"
      viewBox="0 0 760 390" role="img" aria-label="${f} aquarium">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water-top)"/><stop offset="1" stop-color="var(--water-bottom)"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".88" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <clipPath id="tank-interior-clip"><path d="${T}"/></clipPath>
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
      <path d="${ae}" class="tank-outline"/>
      <path d="${oe}" class="water"/>
      <g class="${w.light === !1 ? "equipment-hidden" : ""}" aria-hidden="true">
        <g class="${f === "bowl" ? "equipment-hidden" : ""}">
          <rect x="350" y="50" width="187" height="9" rx="4" fill="#344e46"/>
          <rect x="356" y="47" width="175" height="5" rx="2.5" fill="#d9ec9b" opacity=".9"/>
          <path class="${t ? "" : "equipment-hidden"}" d="M356 57h175v5H356z" fill="#fff2b0" opacity=".55"/>
        </g>
        <g class="${f === "bowl" ? "" : "equipment-hidden"}">
          <path d="M343 59v-8q0-8 9-8h182q9 0 9 8v8" fill="none" stroke="#344e46" stroke-width="6" stroke-linecap="round"/>
          <path class="${t ? "" : "equipment-hidden"}" d="M351 57h184" stroke="#fff2b0" stroke-width="5" opacity=".65"/>
        </g>
      </g>
      <g class="${i && f !== "bowl" ? "" : "equipment-hidden"}" transform="${de}" aria-hidden="true">
        <rect x="251" y="42" width="43" height="23" rx="4" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M258 59v18h14v-8h23v10h-31v-13h-12V59z" fill="#536f64" stroke="#344e46" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <g class="tank-interior" clip-path="url(#tank-interior-clip)">
      <g class="${i && f !== "bowl" ? "" : "equipment-hidden"}" transform="${de}" aria-hidden="true">
        <path class="filter-spray" d="M293 79q20 3 34 14t18 8"/>
        <circle cx="304" cy="84" r="1.7" fill="#effff7"/><circle cx="315" cy="90" r="1.5" fill="#effff7"/><circle cx="326" cy="98" r="1.8" fill="#effff7"/>
      </g>
      <g class="${i && f === "bowl" ? "" : "equipment-hidden"}" aria-hidden="true">
        <rect x="345" y="139" width="22" height="142" rx="9" fill="#536f64" stroke="#344e46" stroke-width="2"/>
        <path d="M349 151v112m14-112v112" stroke="#91aa91" stroke-width="2" stroke-dasharray="3 5"/>
        <path class="filter-spray" d="M356 139q9-8 18 0"/>
        <rect x="338" y="273" width="36" height="13" rx="5" fill="#344e46"/>
      </g>
      <path class="waterline" d="M249 104q39-5 78 0t78 0t78 0t78 0t79 0"/>
      <path class="glass-glint" d="${K}"/>
      <path d="${et}" stroke="url(#glass)" stroke-width="22"/>
      <g class="${p === "none" ? "equipment-hidden" : ""}" aria-hidden="true">
        <path fill="${D}" d="M248 300q45-13 94 0t96-1t92 2t110-4v37H248z"/>
        ${p === "sand" ? L`<path class="substrate-shadow" fill="${D}" d="M248 321q73-10 143 1t127 0t122-7v18H248z"/>` : z}
        ${p === "gravel" ? L`<g>
          <ellipse class="gravel" cx="269" cy="315" rx="5" ry="3" fill="${D}"/><ellipse class="gravel" cx="284" cy="320" rx="7" ry="4" fill="${D}"/>
          <ellipse class="gravel" cx="301" cy="314" rx="5" ry="3" fill="${D}"/><ellipse class="gravel" cx="320" cy="321" rx="7" ry="4" fill="${D}"/>
          <ellipse class="gravel" cx="340" cy="315" rx="6" ry="3" fill="${D}"/><ellipse class="gravel" cx="359" cy="321" rx="5" ry="3" fill="${D}"/>
          <ellipse class="gravel" cx="380" cy="315" rx="7" ry="4" fill="${D}"/><ellipse class="gravel" cx="401" cy="322" rx="6" ry="3" fill="${D}"/>
          <ellipse class="gravel" cx="422" cy="316" rx="5" ry="3" fill="${D}"/><ellipse class="gravel" cx="442" cy="322" rx="7" ry="4" fill="${D}"/>
          <ellipse class="gravel" cx="463" cy="315" rx="6" ry="3" fill="${D}"/><ellipse class="gravel" cx="483" cy="321" rx="5" ry="3" fill="${D}"/>
          <ellipse class="gravel" cx="504" cy="315" rx="7" ry="4" fill="${D}"/><ellipse class="gravel" cx="526" cy="321" rx="5" ry="3" fill="${D}"/>
          <ellipse class="gravel" cx="548" cy="315" rx="7" ry="4" fill="${D}"/><ellipse class="gravel" cx="570" cy="321" rx="5" ry="3" fill="${D}"/>
          <ellipse class="gravel" cx="591" cy="315" rx="6" ry="3" fill="${D}"/><ellipse class="gravel" cx="612" cy="321" rx="7" ry="4" fill="${D}"/>
        </g>` : z}
        ${p === "soil" ? L`<path d="M254 310q43-6 86 0t90 1 92-2 112-2m-356 12 38-2m47 2 37-3m70 4 43-3m45 4 37-3" fill="none" stroke="color-mix(in srgb, ${D} 68%, #241b16)" stroke-width="2" opacity=".6"/>` : z}
      </g>
      <g class="${h ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="stem" d="M340 302q-7-104-1-177m0 176q31-105 49-164m-48 162q-34-97-55-148m192 150q-6-114 9-185m-11 184q34-99 54-147m-52 146q-42-85-59-131m153 132q-9-98 17-153m-17 153q28-78 50-111"/>
        <path class="plant-back" d="M340 146q-26-26-17-55 23 12 19 43 2-36 24-51 9 30-23 60m45 17q-7-38 17-55 8 28-14 56 24-35 47-31-7 32-48 43m-120-39q-5-35-32-43-5 29 28 48-31-23-50-14 11 27 55 31m155-62q-4-36 21-53 12 29-19 55 26-28 48-19-11 28-49 39m108 65q3-36 30-45 3 30-27 50 31-24 50-13-14 29-54 31m54 31q2-36 25-46 6 29-22 52 28-26 48-18-11 29-51 36"/>
      </g>
      <g class="${g ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="plant-mid" d="M339 237q-27-23-18-48 24 11 20 38 6-29 26-36 4 25-25 43m153-23q-23-26-10-49 21 15 13 40 11-27 32-29-1 25-32 37m-207 3q-25-20-20-42 23 8 24 32 2-27 21-39 9 23-19 47m280 49q-18-23-6-43 18 13 11 35 9-24 29-25-1 23-29 34"/>
        <path class="plant-vein" d="M339 293l1-144m46 144 3-125m101 123 9-164m-199 163-35-107m277 107 34-82"/>
      </g>
      ${V}
      ${ue}
      ${le}
      ${R}
      <g clip-path="url(#tank-interior-clip)" aria-hidden="true">${W}</g>
      <g class="${o ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${A}</g>
      <g class="${s ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${N}</g>
      <g class="${u ? "fish-school" : "equipment-hidden"}" aria-hidden="true">${ce}</g>
      <g class="${re ? "fish-school" : "equipment-hidden"}" aria-hidden="true">
        <g transform="translate(462 263)">
          <g class="fish betta-fish">
            <path d="M-20 0q-20-24-34-4 10 18 34 8z" fill="${se}" stroke="#60404a" stroke-width="2"/>
            <path d="M-16 0q4-17 26-15 17 1 22 15-7 15-27 15Q-12 14-16 0z" fill="${se}" stroke="#60404a" stroke-width="2"/>
            <path d="M-8-12q5-17 21-16 8 11 6 17m-23 22q10 16 24 11l-5-15" fill="${se}" stroke="#60404a" stroke-width="1.5"/>
            <path d="M-7-7q-5 7 0 14" fill="none" stroke="#fff0c8" stroke-width="2" opacity=".8"/>
            <circle cx="20" cy="-3" r="2" fill="#182b28" stroke="#fff" stroke-width="1"/>
          </g>
        </g>
      </g>
      </g>
      <g class="${a ? "" : "equipment-hidden"}" aria-hidden="true">
        <path class="hose" d="${rt}"/>
        <path class="hose-highlight" d="${it}"/>
      </g>
      <g class="${a ? "" : "equipment-hidden"}" clip-path="url(#tank-interior-clip)" aria-hidden="true">
      <g transform="${G}">
        <circle cx="630" cy="232" r="6" fill="#d9e3d6" stroke="#5a7668" stroke-width="2"/>
        <path class="diffuser" d="M602 226v20q0 5 5 5h5q5 0 5-5v-20"/>
        <rect class="diffuser-stone" x="599" y="220" width="23" height="10" rx="5"/>
        <circle class="bubble" cx="604" cy="211" r="3"/><circle class="bubble" cx="590" cy="199" r="4"/><circle class="bubble" cx="610" cy="185" r="2.5"/>
        <circle class="bubble" cx="595" cy="169" r="3"/><circle class="bubble" cx="607" cy="153" r="2.5"/>
      </g>
      </g>
      ${Z.map((e) => this.renderAccessoryIllustration(e, w[e] === !0, f))}
      <path d="M${tt} 339h${nt}" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
      <path d="M${tt + 9} 344v9m${nt - 18} 0v-9" stroke="#66786d" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
	}
	render() {
		if (!this.config || !this.hass) return z;
		let e = !this.entityId("light") || this.entity("light")?.state === "on", t = this.entity("filter")?.state === "on", n = this.entity("co2")?.state === "on", r = !!this.entityId("filter") && this.accessory("filter").show_in_illustration !== !1, i = !!this.entityId("co2") && this.accessory("co2").show_in_illustration !== !1, a = this.config.tank_shape ?? "rectangle", o = rn(this.config), s = an(this.config, o), c = this.config.hardscape_type ?? "rocks", l = this.config.hardscape_amount ?? "some", u = this.config.hardscape_color ?? "#756d60", d = Q(this.config.fish_count, 2, 5), ee = Q(this.config.schooling_fish_count, 5, 10), f = Q(this.config.gold_fish_count, 1, 5), p = Q(this.config.shrimp_count, 1, 3), m = Z.filter((e) => !!this.entityId(e)).length, h = Z.filter((e) => !!this.entityId(e) && this.accessory(e).show_control !== !1), g = this.resolvedControlsPosition(h), _ = this.inlineControls(h, g), v = this.controlsAreIconOnly(h) ? "icons-only" : "", y = Object.fromEntries(Z.map((e) => [e, (e === "light" || !!this.entityId(e)) && this.accessory(e).show_in_illustration !== !1])), b = {
			lightOn: e,
			filterOn: t,
			co2On: n,
			showFilter: r,
			showCo2: i,
			showFish: this.config.show_fish !== !1,
			showSchoolingFish: this.config.show_schooling_fish === !0,
			schoolingFishCount: ee,
			schoolingFishColor: this.config.schooling_fish_color ?? "#62c6ca",
			showGoldFish: this.config.show_gold_fish === !0,
			goldFishCount: f,
			showBackgroundPlants: this.config.show_background_plants ?? this.config.show_plants !== !1,
			showMidgroundPlants: this.config.show_midground_plants ?? this.config.show_plants !== !1,
			foregroundPlantDensity: this.config.foreground_plants ?? (this.config.show_plants === !1 ? "none" : "some"),
			carpetPlantDensity: this.config.carpet_plants ?? "none",
			hardscapeType: c,
			hardscapeAmount: l,
			hardscapeColor: u,
			showShrimp: this.config.show_shrimp === !0,
			fishCount: d,
			fishColors: this.fishColors,
			shrimpCount: p,
			shrimpColors: this.shrimpColors,
			showBetta: this.config.show_betta === !0,
			bettaColor: this.config.betta_color ?? "#d24f62",
			tankShape: a,
			substrateType: o,
			substrateColor: s,
			showAccessories: y
		};
		return I`<ha-card>
      ${this.config.show_title === !1 ? z : I`<header class="header"><h2>${this.config.name?.trim() || "Planted aquarium"}</h2><span class="subtitle">${m}/10 accessories connected</span></header>`}
      <div class="content controls-${g}">
        <div class="scene">${this.renderScene(b)}</div>
        <div class="controls ${v}">
          ${_ ? h.map((e) => this.renderControl(e)) : h.length ? I`
            <button class="more-controls" @click=${this.openControlsDialog}>Accessories (${h.length})</button>` : z}
          ${m === 0 ? I`<p class="missing">Choose accessory entities in the card editor.</p>` : z}
        </div>
      </div>
      ${_ || h.length === 0 ? z : I`<dialog aria-labelledby="accessories-title" @click=${(e) => {
			e.target === e.currentTarget && this.closeControlsDialog();
		}}>
        <div class="dialog-header"><h3 id="accessories-title">Accessories</h3><button aria-label="Close" @click=${this.closeControlsDialog}>×</button></div>
        <div class="dialog-controls">${h.map((e) => this.renderControl(e, !0))}</div>
      </dialog>`}
    </ha-card>`;
	}
};
Y([lt({ attribute: !1 })], $.prototype, "hass", void 0), Y([J()], $.prototype, "config", void 0), Y([J()], $.prototype, "cardWidth", void 0), Y([J()], $.prototype, "cardHeight", void 0), $ = Y([ot("planted-aquarium-card")], $);
var on = class extends q {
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
    details { display: grid; gap: 10px; min-width: 0; padding: 8px 0; border-top: 1px solid var(--divider-color); }
    summary { overflow: hidden; color: var(--primary-text-color); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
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
	updateHardscapeType(e) {
		this.fireConfig({
			...this.config,
			hardscape_type: e.currentTarget.value
		});
	}
	updateHardscapeAmount(e) {
		this.fireConfig({
			...this.config,
			hardscape_amount: e.currentTarget.value
		});
	}
	updatePlantDensity(e, t) {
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
	render() {
		return I`<div class="editor">
      <fieldset class="section"><legend>Card</legend>
        <div class="field"><label for="name">Card title</label><input id="name" .value=${this.config.name ?? "Planted aquarium"} @input=${this.updateName}></div>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_title !== !1} @change=${this.updateShowTitle}>Show title</label>
        <div class="field"><label for="controls-position">Controls position</label>
          <select id="controls-position" .value=${this.config.controls_position ?? "auto"} @change=${this.updateControlsPosition}>
            <option value="auto">Auto</option><option value="bottom">Bottom</option><option value="right">Right side</option>
          </select>
        </div>
      </fieldset>
      <fieldset class="section"><legend>Tank</legend>
        <div class="field"><label for="tank-shape">Shape</label>
          <select id="tank-shape" .value=${this.config.tank_shape ?? "rectangle"} @change=${this.updateTankShape}>
            <option value="square">Square</option><option value="rectangle">Rectangle</option><option value="bowl">Bowl</option>
          </select>
        </div>
      </fieldset>
      <fieldset class="section"><legend>Livestock</legend>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_fish !== !1} @change=${(e) => this.updateVisibility("show_fish", e)}>Show fish</label>
        ${this.config.show_fish === !1 ? z : I`
          <div class="number-field"><label for="fish-count">Number of fish</label>
            <select id="fish-count" class="number-input" .value=${String(Q(this.config.fish_count, 2, 4))} @change=${(e) => this.updateCount("fish_count", e)}>
              <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
            </select>
          </div>`}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_schooling_fish === !0} @change=${(e) => this.updateVisibility("show_schooling_fish", e)}>Show schooling fish</label>
        ${this.config.show_schooling_fish === !0 ? I`
          <div class="number-field"><label for="schooling-fish-count">Number of schooling fish</label>
            <select id="schooling-fish-count" class="number-input" .value=${String(Q(this.config.schooling_fish_count, 5, 10))} @change=${(e) => this.updateCount("schooling_fish_count", e)}>
              ${Array.from({ length: 10 }, (e, t) => I`<option value=${t + 1}>${t + 1}</option>`)}
            </select>
          </div>
          <div class="field"><label for="schooling-fish-color">Schooling fish color</label>
            <input id="schooling-fish-color" class="color-input" type="color" .value=${this.config.schooling_fish_color ?? "#62c6ca"} @input=${(e) => this.updateColor("schooling_fish_color", e)}></div>` : z}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_betta === !0} @change=${(e) => this.updateVisibility("show_betta", e)}>Show betta</label>
        ${this.config.show_betta === !0 ? I`<div class="field"><label for="betta-color">Betta color</label>
          <input id="betta-color" class="color-input" type="color" .value=${this.config.betta_color ?? "#d24f62"} @input=${(e) => this.updateColor("betta_color", e)}></div>` : z}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_shrimp === !0} @change=${(e) => this.updateVisibility("show_shrimp", e)}>Show cherry shrimp</label>
        ${this.config.show_shrimp === !0 ? I`<div class="number-field"><label for="shrimp-count">Number of shrimp</label>
          <select id="shrimp-count" class="number-input" .value=${String(Q(this.config.shrimp_count, 1, 2))} @change=${(e) => this.updateCount("shrimp_count", e)}>
            <option value="1">1</option><option value="2">2</option><option value="3">3</option>
          </select>
        </div>` : z}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_gold_fish === !0} @change=${(e) => this.updateVisibility("show_gold_fish", e)}>Show goldfish</label>
        ${this.config.show_gold_fish === !0 ? I`<div class="number-field"><label for="gold-fish-count">Number of goldfish</label>
          <select id="gold-fish-count" class="number-input" .value=${String(Q(this.config.gold_fish_count, 1, 5))} @change=${(e) => this.updateCount("gold_fish_count", e)}>
            ${Array.from({ length: 5 }, (e, t) => I`<option value=${t + 1}>${t + 1}</option>`)}
          </select>
        </div>` : z}
      </fieldset>
      <fieldset class="section"><legend>Aquascape</legend>
        <div class="field"><label for="substrate-type">Substrate</label>
          <select id="substrate-type" .value=${rn(this.config)} @change=${this.updateSubstrateType}>
            <option value="gravel">Gravel</option><option value="sand">Sand</option><option value="soil">Soil</option><option value="none">None</option>
          </select>
        </div>
        ${rn(this.config) === "none" ? z : I`<div class="field"><label for="substrate-color">Substrate color</label>
          <input id="substrate-color" class="color-input" type="color" .value=${an(this.config, rn(this.config))} @input=${(e) => this.updateColor("substrate_color", e)}></div>`}
        <div class="field"><label for="hardscape-type">Hardscaping</label>
          <select id="hardscape-type" .value=${this.config.hardscape_type ?? "rocks"} @change=${this.updateHardscapeType}>
            <option value="rocks">Rocks</option><option value="coral">Coral</option><option value="none">None</option>
          </select>
        </div>
        ${this.config.hardscape_type === "none" ? z : I`
          <div class="field"><label for="hardscape-amount">Amount</label>
            <select id="hardscape-amount" .value=${this.config.hardscape_amount ?? "some"} @change=${this.updateHardscapeAmount}>
              <option value="few">Few</option><option value="some">Some</option><option value="many">Many</option>
            </select>
          </div>
          ${this.config.hardscape_type === "rocks" ? I`<div class="field"><label for="hardscape-color">Rock color</label>
            <input id="hardscape-color" class="color-input" type="color" .value=${this.config.hardscape_color ?? "#756d60"} @input=${(e) => this.updateColor("hardscape_color", e)}></div>` : z}`}
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_background_plants ?? this.config.show_plants !== !1} @change=${(e) => this.updateVisibility("show_background_plants", e)}>Background plants (tall)</label>
        <label class="checkbox-field"><input type="checkbox" .checked=${this.config.show_midground_plants ?? this.config.show_plants !== !1} @change=${(e) => this.updateVisibility("show_midground_plants", e)}>Midground plants</label>
        <div class="field"><label for="foreground-plants">Foreground plants (short)</label>
          <select id="foreground-plants" .value=${this.config.foreground_plants ?? (this.config.show_plants === !1 ? "none" : "some")} @change=${(e) => this.updatePlantDensity("foreground_plants", e)}>
            <option value="none">None</option><option value="few">Few</option><option value="some">Some</option><option value="many">Many</option>
          </select>
        </div>
        <div class="field"><label for="carpet-plants">Carpet plants</label>
          <select id="carpet-plants" .value=${this.config.carpet_plants ?? "none"} @change=${(e) => this.updatePlantDensity("carpet_plants", e)}>
            <option value="none">None</option><option value="few">Few</option><option value="some">Some</option><option value="many">Many</option>
          </select>
        </div>
      </fieldset>
      <fieldset class="section"><legend>Accessories</legend>
        ${Z.map((e) => {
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
			return I`<details>
            <summary>${X[e]}${n ? `: ${n}` : ""}</summary>
            <div class="field"><label>${X[e]} entity</label>
              <ha-entity-picker .hass=${this.hass} .value=${n}
                .includeDomains=${i}
                @value-changed=${(t) => this.updateAccessoryEntity(e, t)}></ha-entity-picker>
            </div>
            ${n ? I`
              <div class="field"><label>Name</label><input .value=${t.name ?? X[e]} @input=${(t) => this.updateAccessoryName(e, t)}></div>
              <div class="field"><label>Icon</label><ha-icon-picker .hass=${this.hass} .value=${t.icon ?? ut[e]}
                @value-changed=${(t) => this.updateAccessoryIcon(e, t)}></ha-icon-picker></div>
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_icon !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_icon", t)}>Show icon</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_name !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_name", t)}>Show name</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_in_illustration !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_in_illustration", t)}>Show in aquarium illustration</label>
              ${e === "powerhead" || e === "wavemaker" ? I`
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
                </div>` : z}
              <label class="checkbox-field"><input type="checkbox" .checked=${t.show_control !== !1}
                @change=${(t) => this.updateAccessoryToggle(e, "show_control", t)}>Show control</label>
              <label class="checkbox-field"><input type="checkbox" .checked=${r || t.view_only === !0} ?disabled=${r}
                @change=${(t) => this.updateAccessoryToggle(e, "view_only", t)}>Display as view only</label>
            ` : z}
          </details>`;
		})}
      </fieldset>
    </div>`;
	}
};
Y([lt({ attribute: !1 })], on.prototype, "hass", void 0), Y([J()], on.prototype, "config", void 0), on = Y([ot("planted-aquarium-card-editor")], on), window.customCards = window.customCards || [], window.customCards.push({
	type: "planted-aquarium-card",
	name: "Planted Aquarium",
	description: "Illustrated planted aquarium with Light, Filter, and CO₂ switch controls.",
	preview: !0
});
