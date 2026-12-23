// 858 bootstrap.bxb (module 710)
import type { Packet } from '../../../../bytepacking/Packet';
import { GWCWorld } from './GWCWorld';

export class GWCClient {
    static init() {}

    static getWorld(v: number) {
        if (!loaded || v < minWorldID || v > maxWorldID) {
            return undefined;
        } else {
            return worlds[v - minWorldID];
        }
    }

    static reset() {
        worlds = null;
        u = null;
        loaded = false;
    }

    static decode(packet: Packet) {
        const v = packet.g1();
        if (v !== i) {
            return false;
        }
        const x = packet.g1() === s;
        if (x) {
            k(packet);
        }
        a(packet);
        return true;
    }

    static getMinWorldID() {
        return minWorldID;
    }

    static getMaxWorldID() {
        return maxWorldID;
    }

    static getCount() {
        return count;
    }

    static getWorldListLength() {
        return length;
    }
}
const i = 2;

const s = 1;
const e = -1;
let loaded = false;
let worlds: GWCWorld[] | null = null;
let minWorldID: number, maxWorldID: number, count: number;
let u = null;
let length = -1;

function k(packet: Packet) {
    let v: number;

    const B = packet.gSmart1or2();
    u = new Array(B);
    for (v = 0; v < B; v++) {
        u[v] = {
            countryCode: packet.gSmart1or2(),
            name: packet.gjstr(true)
        };
    }
    minWorldID = packet.gSmart1or2();
    maxWorldID = packet.gSmart1or2();
    count = packet.gSmart1or2();
    worlds = new Array(maxWorldID - minWorldID + 1);
    for (v = 0; v < count; v++) {
        const C = packet.gSmart1or2();
        const A = packet.g1();
        const x = packet.g4();
        const z = packet.gSmart1or2();
        let y = undefined;
        if (z !== 0) {
            y = packet.gjstr(true);
        }
        worlds[C] = new GWCWorld(A, u[A], x, z, y, C + minWorldID, packet.gjstr(true), packet.gjstr(true), e);
    }
    length = packet.g4();
    loaded = true;
}
function a(packet: Packet) {
    for (let v = 0; v < count; v++) {
        const y = packet.gSmart1or2();
        let x = packet.g2();
        if (x === 65535) {
            x = e;
        }
        if (worlds[y] !== undefined) {
            worlds[y].setPopulation(x);
        }
    }
}
