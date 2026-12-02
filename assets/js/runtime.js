/*
 * Next Pattern Intel site runtime
 * --------------------------------
 * A tiny template renderer for index.html. It reads the markup in
 * <template id="app-template">, fills {{holes}} from the component's
 * renderVals(), and updates the page in place when state changes,
 * so CSS transitions and animations keep running.
 *
 * Template syntax (used in index.html):
 *   {{name}} / {{item.field}}          value lookup (text or attribute)
 *   <sc-if value="{{flag}}">…</sc-if>  render children only when truthy
 *   <sc-for list="{{items}}" as="it">  repeat children for each item
 *   onClick="{{handler}}"              event listener (any onXxx)
 *   ref="{{fn}}"                       fn(element) after it is created
 *
 * The page logic lives in assets/js/site.js (class Component).
 */
(function () {
  'use strict';

  var HTML_NS = 'http://www.w3.org/1999/xhtml';
  var ONLY = /^\{\{\s*([\w$.]+)\s*\}\}$/;
  var HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g;

  function lookup(scope, path) {
    var parts = path.split('.');
    var o = scope;
    for (var i = 0; i < parts.length; i++) {
      if (o == null) return undefined;
      o = o[parts[i]];
    }
    return o;
  }

  function evaluate(str, scope) {
    var m = str.match(ONLY);
    if (m) return lookup(scope, m[1]);
    return str.replace(HOLE, function (_, p) {
      var v = lookup(scope, p);
      return v == null ? '' : String(v);
    });
  }

  function isDynamic(s) { return s.indexOf('{{') !== -1; }

  // ---- compile the template once into a light description ----
  function compileChildren(parent, defs) {
    var out = [];
    var nodes = parent.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      var d = compileNode(nodes[i], defs);
      if (d) out.push(d);
    }
    return out;
  }

  function compileNode(n, defs) {
    if (n.nodeType === 3) {
      return isDynamic(n.nodeValue) ? { k: 'text', t: n.nodeValue } : { k: 'stext', t: n.nodeValue };
    }
    if (n.nodeType !== 1) return null;
    var name = n.localName;
    if (name === 'sc-def') {
      var defName = n.getAttribute('name');
      if (defName && defs) defs[defName] = compileChildren(n, defs);
      return null;
    }
    if (name === 'sc-use') {
      var useName = n.getAttribute('name');
      return { k: 'frag', kids: (useName && defs && defs[useName]) ? defs[useName] : [] };
    }
    if (name === 'sc-for') return { k: 'for', list: n.getAttribute('list'), as: n.getAttribute('as'), kids: compileChildren(n, defs) };
    if (name === 'sc-if') return { k: 'if', val: n.getAttribute('value'), kids: compileChildren(n, defs) };
    var attrs = [];
    for (var i = 0; i < n.attributes.length; i++) {
      var a = n.attributes[i];
      if (a.name.indexOf('hint-placeholder') === 0) continue;
      attrs.push({ name: a.name, v: a.value, dyn: isDynamic(a.value) });
    }
    return { k: 'el', tag: n.localName, ns: n.namespaceURI, attrs: attrs, kids: compileChildren(n, defs) };
  }

  // ---- mounting and updating ----
  function eventName(attr, tag) {
    var ev = attr.slice(2).toLowerCase();
    // React-style onChange on text fields fires on every keystroke.
    if (ev === 'change' && (tag === 'input' || tag === 'textarea')) return 'input';
    return ev;
  }

  function setAttr(el, name, v) {
    if (v == null) { el.removeAttribute(name); return; }
    if (name === 'value' && 'value' in el && el.namespaceURI === HTML_NS) {
      if (el.value !== String(v)) el.value = String(v);
      return;
    }
    el.setAttribute(name, String(v));
  }

  function mountList(descs, scope, parent, before, ctx) {
    var out = [];
    for (var i = 0; i < descs.length; i++) out.push(mountNode(descs[i], scope, parent, before, ctx));
    return out;
  }

  function mountNode(d, scope, parent, before, ctx) {
    if (d.k === 'stext') {
      var s = document.createTextNode(d.t);
      parent.insertBefore(s, before);
      return { update: function () {}, destroy: function (detach) { if (detach) s.remove(); } };
    }
    if (d.k === 'frag') {
      var fk = mountList(d.kids, scope, parent, before, ctx);
      return {
        update: function (sc) { for (var j = 0; j < fk.length; j++) fk[j].update(sc); },
        destroy: function (detach) { for (var j = 0; j < fk.length; j++) fk[j].destroy(detach); }
      };
    }
    if (d.k === 'text') return mountText(d, scope, parent, before);
    if (d.k === 'el') return mountEl(d, scope, parent, before, ctx);
    if (d.k === 'if') return mountIf(d, scope, parent, before, ctx);
    return mountFor(d, scope, parent, before, ctx);
  }

  function mountText(d, scope, parent, before) {
    var str = function (sc) { var v = evaluate(d.t, sc); return v == null ? '' : String(v); };
    var last = str(scope);
    var node = document.createTextNode(last);
    parent.insertBefore(node, before);
    return {
      update: function (sc) { var v = str(sc); if (v !== last) { node.nodeValue = v; last = v; } },
      destroy: function (detach) { if (detach) node.remove(); }
    };
  }

  function mountEl(d, scope, parent, before, ctx) {
    var el = d.ns && d.ns !== HTML_NS ? document.createElementNS(d.ns, d.tag) : document.createElement(d.tag);
    var dyn = [];
    var handlers = {};
    var refFn = null;
    d.attrs.forEach(function (a) {
      if (a.name === 'ref') { refFn = evaluate(a.v, scope); return; }
      if (a.name.indexOf('on') === 0 && a.dyn) {
        var ev = eventName(a.name, d.tag);
        handlers[ev] = evaluate(a.v, scope);
        el.addEventListener(ev, function (e) { var h = handlers[ev]; if (typeof h === 'function') h(e); });
        dyn.push({ a: a, ev: ev });
        return;
      }
      if (a.dyn) { var v = evaluate(a.v, scope); setAttr(el, a.name, v); dyn.push({ a: a, last: v }); }
      else el.setAttribute(a.name, a.v);
    });
    var kids = mountList(d.kids, scope, el, null, ctx);
    parent.insertBefore(el, before);
    if (typeof refFn === 'function') ctx.refs.push(function () { refFn(el); });
    return {
      update: function (sc) {
        for (var i = 0; i < dyn.length; i++) {
          var x = dyn[i];
          if (x.ev) { handlers[x.ev] = evaluate(x.a.v, sc); continue; }
          var v = evaluate(x.a.v, sc);
          if (v !== x.last) { setAttr(el, x.a.name, v); x.last = v; }
        }
        for (var j = 0; j < kids.length; j++) kids[j].update(sc);
      },
      destroy: function (detach) {
        for (var j = 0; j < kids.length; j++) kids[j].destroy(false);
        if (typeof refFn === 'function') refFn(null);
        if (detach) el.remove();
      }
    };
  }

  function mountIf(d, scope, parent, before, ctx) {
    var anchor = document.createComment('if');
    parent.insertBefore(anchor, before);
    var kids = evaluate(d.val, scope) ? mountList(d.kids, scope, parent, anchor, ctx) : null;
    return {
      update: function (sc) {
        var on = !!evaluate(d.val, sc);
        if (on && !kids) kids = mountList(d.kids, sc, anchor.parentNode, anchor, ctx);
        else if (!on && kids) { kids.forEach(function (k) { k.destroy(true); }); kids = null; }
        else if (kids) kids.forEach(function (k) { k.update(sc); });
      },
      destroy: function (detach) {
        if (kids) kids.forEach(function (k) { k.destroy(detach); });
        if (detach) anchor.remove();
      }
    };
  }

  function mountFor(d, scope, parent, before, ctx) {
    var anchor = document.createComment('for');
    parent.insertBefore(anchor, before);
    var items = [];
    var scopeFor = function (sc, item) { var s = Object.create(sc); s[d.as] = item; return s; };
    var sync = function (sc) {
      var list = evaluate(d.list, sc) || [];
      var n = list.length, i;
      for (i = 0; i < Math.min(n, items.length); i++) {
        var s = scopeFor(sc, list[i]);
        items[i].forEach(function (k) { k.update(s); });
      }
      for (i = items.length; i < n; i++) items.push(mountList(d.kids, scopeFor(sc, list[i]), anchor.parentNode, anchor, ctx));
      while (items.length > n) items.pop().forEach(function (k) { k.destroy(true); });
    };
    sync(scope);
    return {
      update: sync,
      destroy: function (detach) {
        items.forEach(function (kids) { kids.forEach(function (k) { k.destroy(detach); }); });
        items = [];
        if (detach) anchor.remove();
      }
    };
  }

  // ---- component base class used by assets/js/site.js ----
  var schedule = function () {};

  window.DCLogic = function DCLogic() { this.state = {}; this.props = {}; };
  window.DCLogic.prototype.setState = function (patch) {
    var next = typeof patch === 'function' ? patch(this.state || {}) : patch;
    this.state = Object.assign({}, this.state || {}, next || {});
    schedule();
  };

  window.startSite = function (Component, props) {
    var tpl = document.getElementById('app-template');
    var root = document.getElementById('app');
    var descs = compileChildren(tpl.content, {});
    var c = new Component();
    c.state = c.state || {};
    c.props = Object.assign({}, props || {}, c.props || {});
    var ctx = { refs: [] };
    var inst = null;
    var pending = false;
    var rendering = false;

    function render() {
      rendering = true;
      try {
        var vals = c.renderVals();
        if (!inst) inst = mountList(descs, vals, root, null, ctx);
        else for (var i = 0; i < inst.length; i++) inst[i].update(vals);
      } finally { rendering = false; }
      var refs = ctx.refs.splice(0);
      refs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    }

    schedule = function () {
      if (pending) return;
      pending = true;
      Promise.resolve().then(function () { pending = false; render(); });
    };

    render();
    if (typeof c.componentDidMount === 'function') c.componentDidMount();
    window.addEventListener('pagehide', function (e) {
      if (e && e.persisted) return;
      if (typeof c.componentWillUnmount === 'function') c.componentWillUnmount();
    });
    return c;
  };
})();
