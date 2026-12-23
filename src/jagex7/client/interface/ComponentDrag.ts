// 858 bootstrap.bgz (module 433)
import type { Component } from '../../game/runetek5/config/iftype/Component';
import type { InterfaceDefinition } from '../../game/runetek5/config/iftype/InterfaceDefinition';
import { Rect } from '../../math/primitives/Rect';

export class ComponentDrag {
    static member6988() {
        return n;
    }

    static member6989() {
        return k;
    }

    static member6990(t: Component | null, s: InterfaceDefinition | null) {
        n = t;
        k = s;
    }

    static getLayer() {
        return j;
    }

    static member6991(s: Component | typeof g | null) {
        j = s;
    }

    static member6992() {
        return m;
    }

    static member6993(s: Component | null) {
        m = s;
    }

    static getBounds() {
        return e;
    }

    static member6994(t: number[], s: number[]) {
        e = new Rect({
            minPoint: t,
            maxPoint: s
        });
    }

    static member6995() {
        return i;
    }

    static member6996(s: number, t: number) {
        i[0] = s;
        i[1] = t;
    }

    static member6997() {
        return r;
    }

    static member6998(s: number, t: number) {
        r[0] = s;
        r[1] = t;
    }

    static member6999() {
        return d;
    }

    static member7000(s: number) {
        d = s;
    }

    static member7001() {
        d++;
    }

    static member7002() {
        return c;
    }

    static member7003(s: boolean) {
        c = s;
    }

    static member7004() {
        return q;
    }

    static member7005(s: boolean) {
        q = s;
    }

    static member7006() {
        return a;
    }

    static member7007(s: boolean) {
        a = s;
    }

    static member7008() {
        return b;
    }

    static member7009(s: boolean) {
        b = s;
    }

    static member7010() {
        return o;
    }

    static member7011(s: number, t: number) {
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
let n: Component | null = null;
let k: InterfaceDefinition | null = null;
let j: Component | typeof g | null = null;
let m: Component | null = null;
let e = new Rect({
    minPoint: [0, 0],
    maxPoint: [0, 0]
});
const i: number[] = [];
const r: number[] = [];
let d = 0;
let c = false;
let q = false;
let a = false;
let b = false;
const o: number[] = [];
const g = { getScrollX: () => 0, getScrollY: () => 0, getParentLayer$0: () => -1 };
