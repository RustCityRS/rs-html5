// 858 bootstrap.bgz (module 433)
import { Rect } from '../../math/primitives/Rect';
export class ComponentDrag {
    static member6988() {
        return n;
    }
    static member6989() {
        return k;
    }
    static member6990(t, s) {
        n = t;
        k = s;
    }
    static getLayer() {
        return j;
    }
    static member6991(s) {
        j = s;
    }
    static member6992() {
        return m;
    }
    static member6993(s) {
        m = s;
    }
    static getBounds() {
        return e;
    }
    static member6994(t, s) {
        e = Rect({
            minPoint: t,
            maxPoint: s
        });
    }
    static member6995() {
        return i;
    }
    static member6996(s, t) {
        i[0] = s;
        i[1] = t;
    }
    static member6997() {
        return r;
    }
    static member6998(s, t) {
        r[0] = s;
        r[1] = t;
    }
    static member6999() {
        return d;
    }
    static member7000(s) {
        d = s;
    }
    static member7001() {
        d++;
    }
    static member7002() {
        return c;
    }
    static member7003(s) {
        c = s;
    }
    static member7004() {
        return q;
    }
    static member7005(s) {
        q = s;
    }
    static member7006() {
        return a;
    }
    static member7007(s) {
        a = s;
    }
    static member7008() {
        return b;
    }
    static member7009(s) {
        b = s;
    }
    static member7010() {
        return o;
    }
    static member7011(s, t) {
        o[0] = s;
        o[1] = t;
    }
    static member7012() {
        return j === g;
    }
    static member7013() {
        return g;
    }
    static member7014() {
        j = g;
    }
}
var n = null;
var k = null;
var j = null;
var m = null;
var e = Rect({
    minPoint: [0, 0],
    maxPoint: [0, 0]
});
var i = [];
var r = [];
var d = 0;
var c = false;
var q = false;
var a = false;
var b = false;
var o = [];
var g = {} as Record<string, any>;
