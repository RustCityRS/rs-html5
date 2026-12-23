// 858 bootstrap.bqj (module 588)
import { ClientState } from '../ClientState';

export class TransmissionManager {
    static changeMainState(_oldState: number, newState: number): void {
        if (newState === ClientState.LOGINSCREEN || newState === ClientState.LOBBY) {
            resetTransmissions();
        }
    }

    static member9018() {
        return h;
    }

    static member9019() {
        return G;
    }

    static member9020(H: number) {
        m[B++ & i] = H;
    }

    static member6503() {
        return B;
    }

    static member9021(H: number) {
        return m[H & i];
    }

    static member9022() {
        B += G + 1;
    }

    static member9023(H: number) {
        a[u++ & i] = H;
    }

    static member6509() {
        return u;
    }

    static member9024(H: number) {
        return a[H & i];
    }

    static member9025(H: number) {
        s[t++ & i] = H;
    }

    static member6511() {
        return t;
    }

    static member9026(H: number) {
        return s[H & i];
    }

    static setVarClanTransmitted(H: number) {
        x[q++ & i] = H;
    }

    static member6513() {
        return q;
    }

    static member9028(H: number) {
        return x[H & i];
    }

    static setInvTransmitted(H: number) {
        o[z++ & i] = H;
    }

    static member6505() {
        return z;
    }

    static member9030(H: number) {
        return o[H & i];
    }

    static member9031(H: number) {
        C[v++ & i] = H;
    }

    static member6507() {
        return v;
    }

    static member9032(H: number) {
        return C[H & i];
    }

    static setChatTransmitted(): void {
        chatTransmitCycle = h;
    }

    static getChatTransmitCycle(): number {
        return chatTransmitCycle;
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

    static setFriendChatTransmitted(): void {
        friendChatTransmitCycle = h;
    }

    static getFriendChatTransmitCycle(): number {
        return friendChatTransmitCycle;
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

    static mainLogic(H: number) {
        h = H;
    }
}
let h = 1;
const G = 64;
const i = G - 1;
const m = new Array<number>(G);
let B = 0;
const a = new Array<number>(G);
let u = 0;
const s = new Array<number>(G);
let t = 0;
const x = new Array<number>(G);
let q = 0;
const o = new Array<number>(G);
let z = 0;
const C = new Array<number>(G);
let v = 0;
let chatTransmitCycle = 0;
let j = 0;
let y = 0;
let friendChatTransmitCycle = 0;
let r = 0;
let e = 0;
let n = 0;
let b = 0;
let F = 0;
let E = 0;
let c = 0;

function resetTransmissions(): void {
    B = 0;
    u = 0;
    t = 0;
    q = 0;
    z = 0;
    v = 0;
    chatTransmitCycle = 0;
    j = 0;
    y = 0;
    friendChatTransmitCycle = 0;
    r = 0;
    e = 0;
    n = 0;
    b = 0;
    F = 0;
    c = 0;
}
