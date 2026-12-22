// 858 f.ehe, bootstrap.bag (module 189)
import { ModelRaw } from '../../runetek7/model/ModelRaw';
export function CreateQuad(c) {
    const g = {} as {
        member1881: () => any;
        member1882: () => any;
        member1883: () => any;
        getRGBA: () => any;
        member1884: () => any;
        member2008: () => any;
    };
    let i;
    g.member1881 = function () {
        return i;
    };
    let e;
    g.member1882 = function () {
        return e;
    };
    let b;
    g.member1883 = function () {
        return b;
    };
    let h;
    g.getRGBA = function () {
        return h;
    };
    g.member1884 = function () {
        return undefined;
    };
    if (c.vertexA !== undefined && c.vertexB !== undefined && c.vertexC !== undefined && c.vertexD !== undefined && c.rgba !== undefined) {
        h = c.rgba;
        let d = -1;
        if (c.member2007 !== undefined) {
            d = c.member2007;
        }
        if (c.member2131 !== undefined) {
            e = new Array(4);
            e[0] = c.member2131[0];
            e[1] = c.member2131[1];
            e[2] = c.member2131[2];
            e[3] = c.member2131[3];
        } else {
            e = new Array(4);
            e[0] = d;
            e[1] = d;
            e[2] = d;
            e[3] = d;
        }
        i = new Array(4);
        i[0] = c.vertexA;
        i[1] = c.vertexB;
        i[2] = c.vertexC;
        i[3] = c.vertexD;
        b = new Array(2);
        b[0] = [0, 2, 1];
        b[1] = [0, 3, 2];
        if (c.member2132 === true) {
            b[2] = [0, 1, 2];
            b[3] = [0, 2, 3];
        }
    } else {
        throw new Error('1515 ');
    }
    g.member2008 = function () {
        return ModelRaw({
            member1880: g
        });
    };
    c = undefined;
    return g;
}
