// 858 bootstrap.bqj (module 588)
import { ClientState } from '../ClientState';

export class TransmissionManager {
    static changeMainState(_oldState: number, newState: number): void {
        if (newState === ClientState.LOGINSCREEN || newState === ClientState.LOBBY) {
            resetTransmissions();
        }
    }

    static getCurrentCycle() {
        return h;
    }

    static getHistorySize() {
        return G;
    }

    static setVarTransmitted(H: number) {
        m[B++ & i] = H;
    }

    static getVarChangeCount() {
        return B;
    }

    static getChangedVar(H: number) {
        return m[H & i];
    }

    static invalidateAllVars() {
        B += G + 1;
    }

    static setVarcTransmitted(H: number) {
        a[u++ & i] = H;
    }

    static getVarcChangeCount() {
        return u;
    }

    static getChangedVarc(H: number) {
        return a[H & i];
    }

    static setVarcStringTransmitted(H: number) {
        s[t++ & i] = H;
    }

    static getVarcStringChangeCount() {
        return t;
    }

    static getChangedVarcString(H: number) {
        return s[H & i];
    }

    static setVarClanTransmitted(H: number) {
        x[q++ & i] = H;
    }

    static getClanVarChangeCount() {
        return q;
    }

    static getChangedClanVar(H: number) {
        return x[H & i];
    }

    static setInvTransmitted(H: number) {
        o[z++ & i] = H;
    }

    static getInventoryChangeCount() {
        return z;
    }

    static getChangedInventory(H: number) {
        return o[H & i];
    }

    static setStatTransmitted(H: number) {
        C[v++ & i] = H;
    }

    static getStatChangeCount() {
        return v;
    }

    static getChangedStat(H: number) {
        return C[H & i];
    }

    static setChatTransmitted(): void {
        chatTransmitCycle = h;
    }

    static getChatTransmitCycle(): number {
        return chatTransmitCycle;
    }

    static setFriendTransmitted() {
        j = h;
    }

    static getFriendTransmitCycle() {
        return j;
    }

    static setMiscTransmitted() {
        y = h;
    }

    static getMiscTransmitCycle() {
        return y;
    }

    static setFriendChatTransmitted(): void {
        friendChatTransmitCycle = h;
    }

    static getFriendChatTransmitCycle(): number {
        return friendChatTransmitCycle;
    }

    static setClanSettingsTransmitted() {
        r = h;
    }

    static getClanSettingsTransmitCycle() {
        return r;
    }

    static setClanChannelTransmitted() {
        e = h;
    }

    static getClanChannelTransmitCycle() {
        return e;
    }

    static setStockTransmitted() {
        n = h;
    }

    static getStockTransmitCycle() {
        return n;
    }

    static setPlayerGroupTransmitted() {
        b = h;
    }

    static getPlayerGroupTransmitCycle() {
        return b;
    }

    static setPlayerGroupVarpTransmitted() {
        F = h;
    }

    static getPlayerGroupVarpTransmitCycle() {
        return F;
    }

    static setCameraUpdateTransmitted() {
        E = h;
    }

    static getCameraUpdateTransmitCycle() {
        return E;
    }

    static setCamFinishedTransmitted() {
        c = h;
    }

    static getCamFinishedTransmitCycle() {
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
