// 858 bootstrap.et (module 389)
import { LinkedList } from '../../../datastructure/LinkedList';
export class DynamicPointLightManager {
    static add(d) {
        if (d === undefined) {
            throw new Error('1588 ');
        }
        if (d === null) {
            throw new Error('1589 ');
        }
        const e = d.member4531();
        if (e === -1) {
            return;
        }
        let c = a[e];
        if (c === undefined) {
            c = a[e] = new LinkedList();
        }
        c.addLast(d);
    }
    static remove(d) {
        const e = d.member4531();
        if (e === -1) {
            return;
        }
        if (d.next === undefined) {
        }
        const c = a[e];
        if (c === undefined) {
        }
        c.unlink(d);
        if (c.getLength() === 0) {
            a[e] = undefined;
        }
    }
    static get(c) {
        return a[c];
    }
}
var a = [];
