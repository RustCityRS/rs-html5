// 858 bootstrap.bis (module 531)
import { CrossType } from './CrossType';
import { HardCodedSprites } from '../draw/HardCodedSprites';
const a = 1;
const d = 20;
const e = 5;
const b = 4;
export function Cross() {
    const i = {} as { member8583: (r?: any, t?: any, s?: any) => void; mainDraw: (r?: any) => void; mainLogic: () => void };
    let h = CrossType.NONE;
    let n = 0;
    let m = 0;
    let g = 0;
    const k = function () {
        h = CrossType.NONE;
        n = 0;
        m = 0;
        g = 0;
    };
    i.member8583 = function (r, t, s) {
        g = 0;
        h = s;
        n = r;
        m = t;
    };
    const o = i.member8583;
    i.mainDraw = function (r) {
        if (h === CrossType.NONE) {
            return;
        }
        const u = HardCodedSprites.member6013(HardCodedSprites.member5998.cross);
        if (u === null) {
            return;
        }
        let x = Math.floor(g / (e * a));
        if (h === CrossType.member8582) {
            x = x + b;
        }
        const t = u[x];
        if (t === undefined || t === null) {
            return;
        }
        const s = t.member3577.member1539();
        const v = s.member1285(t.member3577.member1494());
        r.member3594(
            n - Math.floor(t.width / 2),
            m - Math.floor(t.height / 2),
            t.width,
            t.height,
            4294967295,
            v.member493,
            v.member494,
            v.member495,
            v.member496,
            s.member1277(),
            false
        );
    };
    const j = i.mainDraw;
    i.mainLogic = function () {
        if (h === CrossType.NONE) {
            return;
        }
        g += a;
        if (g >= d) {
            k();
        }
    };
    const q = i.mainLogic;
    return i;
}
