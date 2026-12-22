// 858 f.dib, g.fij, bootstrap.tk (module 132)
import { EffectState } from './EffectState';
export class EffectManager {
    static member1265() {
        return a;
    }
    static getEffectState() {
        return b;
    }
    static member1267(g) {
        if (g !== b) {
            b.member1007();
            b = g;
            b.member1006();
        }
    }
    static init(client) {
        rt7Core = client.rt7Core;
        js5ResourceProvider = client.js5ResourceProvider;
        a = b = EffectState({
            rt7Core: rt7Core,
            js5ResourceProvider: js5ResourceProvider
        });
        b.member1006();
    }
}
var rt7Core;
var js5ResourceProvider;
var a = null;
var b = null;
