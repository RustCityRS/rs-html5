// 858 f.dek, bootstrap.bmc (module 180)
import { mat4 } from '../../../glMatrix/mat4';
export function Joint(e) {
    const i = {} as {
        member1722: () => any;
        member1987: () => any;
        member2009: (j?: any) => void;
        getParent: () => any;
        getChildren: () => any;
        addChild: (j?: any) => void;
        member2014: () => any;
        member1986: () => any;
    };
    let c;
    i.member1722 = function () {
        return c;
    };
    let h;
    i.member1987 = function () {
        return h;
    };
    let d;
    i.member2009 = function (j) {
        d = j;
    };
    let g;
    i.getParent = function () {
        return g;
    };
    let b;
    i.getChildren = function () {
        return b;
    };
    if (e.member2011 !== undefined && e.member2012 !== undefined) {
        c = e.member2011;
        h = e.member2012;
        g = e.parent;
    } else {
        throw new Error('1545 ');
    }
    i.addChild = function (j) {
        if (b === undefined) {
            b = new Array(0);
        }
        b.push(j);
    };
    i.member2014 = function () {
        let j;
        if (g !== undefined) {
            j = g.member2014();
        } else {
            j = mat4.identity();
        }
        const k = mat4.create();
        if (d === undefined) {
            mat4.multiply(j, h, k);
        } else {
            mat4.multiply(j, d, k);
        }
        return k;
    };
    i.member1986 = function () {
        let j;
        if (g !== undefined) {
            j = g.member1986();
        } else {
            j = mat4.identity();
        }
        const k = mat4.create();
        mat4.multiply(j, h, k);
        return k;
    };
    e = undefined;
    return i;
}
