// 858 f.dib, g.fij, bootstrap.tk (module 132)
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { RT7Core } from '../RT7Core';
import { EffectState } from './EffectState';

export class EffectManager {
    static member1265() {
        return a;
    }

    static getEffectState() {
        return b;
    }

    static member1267(g: EffectState) {
        if (g !== b) {
            b.member1007();
            b = g;
            b.member1006();
        }
    }

    static init(client: { rt7Core: typeof RT7Core; js5ResourceProvider: typeof Js5ResourceProvider }) {
        a = b = new EffectState(client);
        b.member1006();
    }
}
let a: EffectState | null = null;
let b: EffectState | null = null;
