// Compact ES2022+ polyfills for older iOS Safari (15.x) & Android WebViews
if (typeof Object.hasOwn !== "function") {
  Object.defineProperty(Object, "hasOwn", {
    value: function (object, property) {
      if (object == null) {
        throw new TypeError("Cannot convert undefined or null to object");
      }
      return Object.prototype.hasOwnProperty.call(Object(object), property);
    },
    configurable: true,
    enumerable: false,
    writable: true,
  });
}

if (typeof Array.prototype.at !== "function") {
  Object.defineProperty(Array.prototype, "at", {
    value: function (n) {
      var len = this.length >>> 0;
      var k = Math.trunc(n) || 0;
      if (k < 0) k += len;
      if (k < 0 || k >= len) return undefined;
      return this[k];
    },
    configurable: true,
    enumerable: false,
    writable: true,
  });
}

if (typeof String.prototype.at !== "function") {
  Object.defineProperty(String.prototype, "at", {
    value: function (n) {
      var str = String(this);
      var k = Math.trunc(n) || 0;
      if (k < 0) k += str.length;
      if (k < 0 || k >= str.length) return undefined;
      return str.charAt(k);
    },
    configurable: true,
    enumerable: false,
    writable: true,
  });
}

if (typeof URL !== "undefined" && typeof URL.canParse !== "function") {
  URL.canParse = function (url, base) {
    try {
      new URL(url, base);
      return true;
    } catch {
      return false;
    }
  };
}

// Protect React DOM reconciliation from browser Auto-Translate (<font> text-node wrappers)
if (typeof window !== "undefined" && typeof Node === "function") {
  var origRemoveChild = Node.prototype.removeChild;
  if (!origRemoveChild.__evminovTranslatePatched) {
    var safeRemoveChild = function (child) {
      if (child && child.parentNode !== this) {
        return child;
      }
      try {
        return origRemoveChild.apply(this, arguments);
      } catch (err) {
        if (err && err.name === "NotFoundError") {
          return child;
        }
        throw err;
      }
    };
    safeRemoveChild.__evminovTranslatePatched = true;
    Node.prototype.removeChild = safeRemoveChild;
  }

  var origInsertBefore = Node.prototype.insertBefore;
  if (!origInsertBefore.__evminovTranslatePatched) {
    var safeInsertBefore = function (newNode, referenceNode) {
      if (referenceNode && referenceNode.parentNode !== this) {
        return newNode;
      }
      try {
        return origInsertBefore.apply(this, arguments);
      } catch (err) {
        if (err && (err.name === "NotFoundError" || err.name === "HierarchyRequestError")) {
          return newNode;
        }
        throw err;
      }
    };
    safeInsertBefore.__evminovTranslatePatched = true;
    Node.prototype.insertBefore = safeInsertBefore;
  }
}

export {};
