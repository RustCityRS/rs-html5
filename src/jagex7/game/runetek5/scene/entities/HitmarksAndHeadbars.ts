// 858 bootstrap.bba (module 470)
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { Hitmark } from './Hitmark';
import { Headbar } from './Headbar';
import { LinkedList } from '../../../../datastructure/LinkedList';
export class HitmarksAndHeadbars {
    declare client: any;
    declare member7594: any[];
    declare member7596: number;
    declare member7597: any[];
    constructor(client) {
        if (client === undefined) {
            throw new Error('1281 ');
        }
        this.client = client;
        this.member7594 = new Array(this.client.gameStateManager.getGraphicsDefaults().member7595());
        this.member7596 = 0;
        this.member7597 = new Array(this.client.gameStateManager.getGraphicsDefaults().member7598());
    }
    member7599() {
        return this.member7594;
    }
    member7600() {
        this.member7601();
        return this.member7597;
    }
    member7602() {
        return this.member7597[0] !== undefined;
    }
    member7603(c, d, m, j, g, q) {
        let i = true;
        let k = true;
        const o = this.client.gameStateManager.getGraphicsDefaults().member7595();
        for (var h = 0; h < o; h++) {
            if (!this.member7594[h]) {
                k = false;
                continue;
            }
            if (this.member7594[h].member7568() > g) {
                i = false;
            } else {
                k = false;
            }
        }
        let replaceMode = HitmarkConstants.member7585;
        let r = -1;
        let e = 0;
        if (c >= 0) {
            const configType = this.client.configProvider.getConfigType(Js5ConfigGroup.HITMARKTYPE.groupId, c);
            if (configType !== null) {
                replaceMode = configType.getReplaceMode();
                e = configType.getStickTime$0();
            } else {
                replaceMode = HitmarkConstants.member7585;
                e = HitmarkConstants.member7589;
            }
        }
        if (k) {
            if (replaceMode === HitmarkConstants.member7585) {
                return;
            }
            r = 0;
            let param = 0;
            if (replaceMode === HitmarkConstants.member7586) {
                param = this.member7594[0].member7568();
            } else if (replaceMode === HitmarkConstants.member7587) {
                param = this.member7594[0].getParam();
            }
            for (var h = 1; h < o; h++) {
                if (replaceMode === HitmarkConstants.member7586) {
                    if (this.member7594[h].member7568() < param) {
                        r = h;
                        param = this.member7594[h].member7568();
                    }
                } else if (replaceMode === HitmarkConstants.member7587) {
                    if (this.member7594[h].getParam() < param) {
                        r = h;
                        param = this.member7594[h].getParam();
                    }
                }
            }
            if (replaceMode === HitmarkConstants.member7587 && param >= d) {
                return;
            }
        } else {
            if (i) {
                this.member7596 = 0;
            }
            for (var h = 0; h < o; h++) {
                const t = this.member7596;
                this.member7596 = (this.member7596 + 1) % o;
                if (!this.member7594[t] || this.member7594[t].member7568() <= g) {
                    r = t;
                    break;
                }
            }
        }
        if (r < 0) {
            return;
        }
        this.member7594[r] = Hitmark({
            id: c,
            param: d,
            member7571: g + e + q,
            member7572: m,
            member7573: j
        });
    }
    member7605(c, d) {
        const h = null;
        let e = null;
        let b = 0;
        for (let g = d.getFirst(); g !== null; g = d.getNext()) {
            b++;
            if (g.member7562() === c.member3295) {
                g.replace(c);
                return;
            }
            if (g.member7562() <= c.member3295) {
                e = g;
            }
        }
        if (e === null) {
            if (b < this.client.gameStateManager.getGraphicsDefaults().member7606()) {
                d.addFirst(Headbar(c));
            }
        } else {
            d.addBefore(Headbar(c), e);
            if (d.length > this.client.gameStateManager.getGraphicsDefaults().member7606()) {
                d.unlink(d.getFirst());
            }
        }
    }
    member7607(c) {
        for (let b = c; b < this.member7597.length - 1; b++) {
            this.member7597[b] = this.member7597[b + 1];
        }
        this.member7597[this.member7597.length - 1] = undefined;
    }
    member7608(c) {
        for (let b = 0; b < this.member7597.length; b++) {
            if (this.member7597[b] !== undefined && this.member7597[b].getFirst().member2776().getID() === c) {
                this.member7607(b);
                return;
            }
        }
    }
    member7609(e) {
        var h = this.client.configProvider.getConfigType(Js5ConfigGroup.HEADBARTYPE.groupId, e.id);
        if (h === null) {
            return;
        }
        e.type = h;
        let g = -1;
        let d = -1;
        let priority = h.getPriority();
        let c = 0;
        for (var b = 0; b < this.member7597.length; b++) {
            if (this.member7597[b] === undefined) {
                if (g < 0) {
                    g = b - 1;
                }
                break;
            }
            var h = this.member7597[b].getFirst().member2776();
            if (h.getID() === e.id) {
                const i = this.member7605(e, this.member7597[b]);
                return;
            }
            c++;
            if (h.getShowPriority() <= h.getShowPriority()) {
                g = b;
            }
            if (h.getPriority() > priority) {
                d = b;
                priority = h.getPriority();
            }
        }
        if (d < 0 && c >= this.client.gameStateManager.getGraphicsDefaults().member7598()) {
            return;
        }
        if (c === this.client.gameStateManager.getGraphicsDefaults().member7598()) {
            this.member7607(d);
            if (d <= g) {
                g--;
            }
        }
        for (var b = this.member7597.length - 2; b > g; b--) {
            this.member7597[b + 1] = this.member7597[b];
        }
        this.member7597[g + 1] = new LinkedList();
        this.member7597[g + 1].addFirst(Headbar(e));
    }
    member7601() {
        const gameCycle = this.client.gameStateManager.getGameCycle();
        for (let b = this.member7597.length - 1; b >= 0; b--) {
            if (this.member7597[b] === undefined) {
                continue;
            }
            let d = this.member7597[b].getFirst();
            for (let e = this.member7597[b].getNext(); e !== null; e = this.member7597[b].getNext()) {
                if (e.member7562() <= gameCycle) {
                    this.member7597[b].unlink(d);
                    d = e;
                } else {
                    break;
                }
            }
            if (d.member7562() + d.getStickTime$0 + d.member2776().getStickTime$1() < gameCycle) {
                this.member7597[b].unlink(d);
            }
            if (this.member7597[b].getLength() === 0) {
                this.member7607[b];
            }
        }
    }
}
