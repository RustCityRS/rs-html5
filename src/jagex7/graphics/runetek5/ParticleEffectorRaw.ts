// 858 f.dkp, g.fqw, bootstrap.gu (module 176)
const k = 0;
const g = 1;
const c = 2;
const i = 0;
const m = 1;
const h = 2;
const j = 0;
const b = 1;
const n = 0;
const e = 1;
export class ParticleEffectorRaw {
    member1947: any[] = new Array(3);
    declare member1950: any;
    declare member1951: any;
    declare member1952: boolean;
    constructor(o) {
        this.member1950 = j;
        this.member1951 = n;
        this.member1952 = false;
        if (o !== undefined) {
            a.call(this, o);
        } else {
            throw new Error('871 ');
        }
    }
    member1953() {
        return this.member1947;
    }
    member1954() {
        return this.member1950;
    }
}
var a = function (packet) {
    while (true) {
        const o = packet.g1();
        if (o === 0) {
            break;
        } else if (o === 1) {
            this.member1946 = packet.g2();
        } else if (o === 2) {
            this.member1740 = packet.g1();
        } else if (o === 3) {
            this.member1947[0] = packet.g4s();
            this.member1947[1] = packet.g4s();
            this.member1947[2] = packet.g4s();
        } else if (o === 4) {
            this.member1948 = packet.g1();
            this.member1949 = packet.g4s();
        } else if (o === 6) {
            this.type = packet.g1();
        } else if (o === 8) {
            this.member1950 = b;
        } else if (o === 9) {
            this.member1951 = e;
        } else if (o === 10) {
            this.member1952 = true;
        } else {
            throw new Error('872 ' + o);
        }
    }
};
