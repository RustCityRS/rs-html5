// 858 bootstrap.bqj (module 588)
import { ClientState } from '../ClientState';
export class TransmissionManager {
    declare static changeMainState: typeof D;
    static member9018() {
        return h;
    }
    static member9019() {
        return G;
    }
    static member9020(H) {
        m[B++ & i] = H;
    }
    static member6503() {
        return B;
    }
    static member9021(H) {
        return m[H & i];
    }
    static member9022() {
        B += G + 1;
    }
    static member9023(H) {
        a[u++ & i] = H;
    }
    static member6509() {
        return u;
    }
    static member9024(H) {
        return a[H & i];
    }
    static member9025(H) {
        s[t++ & i] = H;
    }
    static member6511() {
        return t;
    }
    static member9026(H) {
        return s[H & i];
    }
    static setVarClanTransmitted(H) {
        x[q++ & i] = H;
    }
    static member6513() {
        return q;
    }
    static member9028(H) {
        return x[H & i];
    }
    static setInvTransmitted(H) {
        o[z++ & i] = H;
    }
    static member6505() {
        return z;
    }
    static member9030(H) {
        return o[H & i];
    }
    static member9031(H) {
        C[v++ & i] = H;
    }
    static member6507() {
        return v;
    }
    static member9032(H) {
        return C[H & i];
    }
    static member7071() {
        k = h;
    }
    static member9033() {
        return k;
    }
    static member7144() {
        j = h;
    }
    static member9034() {
        return j;
    }
    static member9035() {
        y = h;
    }
    static member9036() {
        return y;
    }
    static member9037() {
        g = h;
    }
    static member9038() {
        return g;
    }
    static member9039() {
        r = h;
    }
    static member9040() {
        return r;
    }
    static member9041() {
        e = h;
    }
    static member9042() {
        return e;
    }
    static member9043() {
        n = h;
    }
    static member9044() {
        return n;
    }
    static member8329() {
        b = h;
    }
    static member9045() {
        return b;
    }
    static member8330() {
        F = h;
    }
    static member9046() {
        return F;
    }
    static member9047() {
        E = h;
    }
    static member9048() {
        return E;
    }
    static member8965() {
        c = h;
    }
    static member9049() {
        return c;
    }
    static mainLogic(H) {
        h = H;
    }
}
var h = 1;
var G = 64;
var i = G - 1;
var m = new Array(G);
var B = 0;
var a = new Array(G);
var u = 0;
var s = new Array(G);
var t = 0;
var x = new Array(G);
var q = 0;
var o = new Array(G);
var z = 0;
var C = new Array(G);
var v = 0;
var k = 0;
var j = 0;
var y = 0;
var g = 0;
var r = 0;
var e = 0;
var n = 0;
var b = 0;
var F = 0;
var E = 0;
var c = 0;
const d = function () {
    B = 0;
    u = 0;
    t = 0;
    q = 0;
    z = 0;
    v = 0;
    k = 0;
    j = 0;
    y = 0;
    g = 0;
    r = 0;
    e = 0;
    n = 0;
    b = 0;
    F = 0;
    c = 0;
};
const D = function (I, H) {
    if (H === ClientState.LOGINSCREEN) {
        d();
    } else if (H === ClientState.LOBBY) {
        d();
    }
};
TransmissionManager.changeMainState = D;
