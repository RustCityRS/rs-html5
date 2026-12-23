// 858 bootstrap.nj (module 584)
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { GUIManager } from '../../../graphics/runetek7/gui/GUIManager';
import { ColourUtils } from '../../../math/colour/ColourUtils';

export class ColourChooser {
    static member8972() {
        return a;
    }

    static member8973(o: number, m: number, k: Component, h: typeof GUIManager) {
        const q = c;
        const s = b;
        for (let r = a - 1; r >= 0; r--) {
            const j = (r << 10) + (q << 7) + s;
            const i = ColourUtils.member1442(j);
            const n = (i << 8) + 255;
            h.member3767(o, m + (((a - 1 - r) * k.getCurrentHeight()) >> 6), k.getCurrentWidth(), (k.getCurrentHeight() >> 6) + 1, n, true);
        }
    }

    static member8974(q: number, n: number, m: Component, k: number, h: typeof GUIManager) {
        for (let r = g - 1; r >= 0; r--) {
            for (let s = e - 1; s >= 0; s--) {
                const j = ((k & (a - 1)) << 10) + (r << 7) + s;
                const i = ColourUtils.member1442(j);
                const o = (i << 8) + 255;
                h.member3767(
                    q + ((s * m.getCurrentWidth()) >> 7),
                    n + (((g - 1 - r) * m.getCurrentHeight()) >> 3),
                    (m.getCurrentWidth() >> 7) + 1,
                    (m.getCurrentHeight() >> 3) + 1,
                    o,
                    true
                );
            }
        }
    }
}
const c = 7;
const b = 127;
const a = 64;
const g = 8;
const e = 128;
