// 858 f.dfv, g.enl, bootstrap.byj (module 74)
export function Effect(d) {
    const e = {} as {
        enableInner?: () => void;
        disableInner?: () => void;
        member517?: () => boolean;
        member519?: (context: unknown) => void;
        member521?: (context: unknown) => void;
        clearInner?: () => void;
        saveStateInner?: (state: unknown) => void;
        loadStateInner?: (state: unknown) => void;
        enable: () => void;
        disable: () => void;
        isEnabled: () => boolean;
        member516: () => any;
        member518: (h?: any) => void;
        member520: (h?: any) => void;
        member522: () => boolean;
        reset: () => void;
        saveState: (i?: any) => void;
        loadState: (i?: any) => void;
    };
    let g;
    let enabled = false;
    e.enable = function () {
        if (!enabled) {
            enabled = true;
            if (e.enableInner !== undefined) {
                e.enableInner();
            }
        }
    };
    e.disable = function () {
        if (enabled) {
            enabled = false;
            if (e.disableInner !== undefined) {
                e.disableInner();
            }
        }
    };
    e.isEnabled = function () {
        return enabled;
    };
    e.member516 = function () {
        if (e.member517 !== undefined) {
            return e.member517();
        } else {
            return false;
        }
    };
    let b = false;
    e.member518 = function (h) {
        b = true;
        if (e.member519 !== undefined) {
            e.member519(h);
        }
    };
    e.member520 = function (h) {
        b = false;
        if (e.member521 !== undefined) {
            e.member521(h);
        }
    };
    e.member522 = function () {
        return b;
    };
    e.reset = function () {
        enabled = false;
        b = false;
        if (e.clearInner !== undefined) {
            e.clearInner();
        }
    };
    e.saveState = function (i) {
        const h = {} as { member524: any };
        h.member524 = enabled;
        if (e.saveStateInner !== undefined) {
            e.saveStateInner(h);
        }
        i[g] = h;
    };
    e.loadState = function (i) {
        const h = i[g];
        enabled = h.member524;
        if (e.loadStateInner !== undefined) {
            e.loadStateInner(h);
        }
    };
    if (d.member526 !== undefined) {
        g = d.member526;
    } else {
        throw new Error('1353 ');
    }
    d = undefined;
    return e;
}
