// 858 bootstrap.et (module 389)
import type { LightSource } from './entities/LightSource';
import { LinkedList } from '../../../datastructure/LinkedList';

export class DynamicPointLightManager {
    static add(d: LightSource) {
        const e = d.member4531();
        if (e === -1) {
            return;
        }
        let c = a[e];
        if (c === undefined) {
            c = a[e] = new LinkedList<LightSource>();
        }
        c.addLast(d);
    }

    static remove(d: LightSource) {
        const e = d.member4531();
        if (e === -1) {
            return;
        }
        const c = a[e];
        c.unlink(d);
        if (c.getLength() === 0) {
            a[e] = undefined;
        }
    }

    static get(c: number) {
        return a[c];
    }
}
const a: Array<LinkedList<LightSource> | undefined> = [];
