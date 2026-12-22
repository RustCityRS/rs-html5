// 858 f.dqn, g.ezv, bootstrap.bve (module 183)
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
export class ParticleRawLoader {
    static member2039() {
        return h;
    }
    static member2040() {
        return groupFileArrayLength;
    }
    static member2041() {
        return e;
    }
    static member2042() {
        return b;
    }
    static member2043() {
        return a;
    }
    static init(r, o, q, n) {
        m = r;
        k = o;
        j = q;
        i = n;
    }
    static destroy() {
        h = 0;
        groupFileArrayLength = 0;
        e = null;
        c = 0;
        b = 0;
        a = null;
    }
    static member2044(n) {
        return e[n];
    }
    static service() {
        if (!m.indexReady(k)) {
            return false;
        }
        let r = true;
        if (e === null) {
            var q = m.groupReady(k, j);
            if (q) {
                groupFileArrayLength = m.getIndex(k).getGroupFileArrayLength(j);
                e = new Array(groupFileArrayLength + 1);
                for (var o = 0; o < groupFileArrayLength; o++) {
                    var n = m.getFile(k, j, o, Js5FetchPriority.member841);
                    if (n !== undefined) {
                        e[o] = new ParticleEmitterRaw(n);
                        h++;
                    }
                }
            } else {
                r = false;
            }
        }
        if (a === null) {
            var q = m.groupReady(k, i);
            if (q) {
                b = m.getIndex(k).getGroupFileArrayLength(i);
                a = new Array(b + 1);
                for (var o = 0; o < b; o++) {
                    var n = m.getFile(k, i, o, Js5FetchPriority.member841);
                    if (n !== undefined) {
                        a[o] = new ParticleEffectorRaw(n);
                        c++;
                    }
                }
            } else {
                r = false;
            }
        }
        return r;
    }
}
var m;
var k;
var j;
var i;
var h = 0;
var groupFileArrayLength = 0;
var e = null;
var c = 0;
var b = 0;
var a = null;
