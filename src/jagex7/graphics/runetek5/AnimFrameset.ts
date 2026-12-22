// 858 bootstrap.rx (module 719)
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';
export class AnimFrameset {
    groupId: number = -1;
    js5ResourceProvider: any = undefined;
    basesJs5: any = undefined;
    animsJs5: any = undefined;
    declare member10046: any;
    declare member10047: number;
    declare member10048: any;
    declare member10049: any[];
    declare member10050: boolean;
    declare member1995: any[];
    constructor(c, e, d, b) {
        this.member10046 = {};
        this.member10047 = 0;
        this.member10048 = null;
        this.member10049 = null;
        this.member10050 = false;
        this.member1995 = null;
        if (c !== undefined && e !== undefined && d !== undefined && b !== undefined) {
            this.groupId = c;
            this.js5ResourceProvider = e;
            this.basesJs5 = d;
            this.animsJs5 = b;
        } else {
            throw new Error('1104 ');
        }
    }
    member2889() {
        return this.member1995;
    }
    member3224() {
        if (this.member1995 !== null) {
            return true;
        }
        if (!this.member10050) {
            if (this.member10048 === null) {
                const c = this.js5ResourceProvider.getIndex(this.animsJs5);
                if (c === null) {
                    return false;
                }
                if (c !== undefined) {
                    this.member10048 = c.getFileIds(this.groupId);
                }
                if (this.member10048 === undefined) {
                    this.member10048 = [];
                }
                this.member10049 = new Array(this.member10048.length);
            }
            var d = true;
            for (var g = 0; g < this.member10048.length; g++) {
                if (!this.js5ResourceProvider.fileReady(this.animsJs5, this.groupId, this.member10048[g])) {
                    d = false;
                }
            }
            if (!d) {
                return false;
            }
            for (g = 0; g < this.member10048.length; g++) {
                this.member10049[g] = this.js5ResourceProvider.getFile(
                    this.animsJs5,
                    this.groupId,
                    this.member10048[g],
                    Js5FetchPriority.member841
                );
                if (this.member10048[g] > this.member10047) {
                    this.member10047 = this.member10048[g];
                }
            }
            this.member10050 = true;
        }
        let b = true;
        for (g = 0; g < this.member10048.length; g++) {
            var e = this.member10049[g];
            e.setPos(1);
            var h = e.g2();
            if (!this.js5ResourceProvider.fileReady(this.basesJs5, h, 0)) {
                b = false;
            }
        }
        if (!b) {
            return false;
        }
        this.member1995 = new Array(this.member10047);
        for (g = 0; g < this.member10048.length; g++) {
            var e = this.member10049[g];
            e.setPos(1);
            var h = e.g2();
            if (this.member10046[h] === undefined) {
                this.member10046[h] = new AnimBase(h, this.js5ResourceProvider.getFile(this.basesJs5, h, 0, Js5FetchPriority.member841));
            }
            e.setPos(0);
            this.member1995[this.member10048[g]] = new AnimFrame(this.member10046[h], e);
        }
        this.member10046 = undefined;
        this.member10048 = undefined;
        this.member10049 = undefined;
        return true;
    }
}
