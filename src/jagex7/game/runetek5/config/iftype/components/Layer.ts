// 858 bootstrap.er (module 458)
import { Component } from '../Component';
const a = 50;
export class Layer extends Component {
    declare member7444: number;
    declare member7445: number;
    declare scrollWidth: number;
    declare scrollHeight: number;
    declare member7448: any;
    declare member7449: any;
    declare member7450: any[];
    declare member7451: any;
    constructor(g, e, n, o, h, i, j, c, m, d, k) {
        super();
        this.member7444 = 0;
        this.member7445 = 0;
        this.scrollWidth = 0;
        this.scrollHeight = 0;
        this.member7448 = null;
        this.member7449 = null;
        this.member7450 = null;
        this.member7451 = null;
        this.initComponent(g, e, n, o, h, i, j, c, m, d, k);
    }
    decodeSpecific(packet, c) {
        this.scrollWidth = packet.g2();
        this.scrollHeight = packet.g2();
        if (c === -1) {
            var d = packet.g1() === 1;
        }
        return {
            colour$1: 0,
            alpha: 255,
            clickthrough: d
        };
    }
    getScrollX() {
        return this.member7444;
    }
    member7452(c) {
        this.member7444 = c;
    }
    getScrollY() {
        return this.member7445;
    }
    member7453(c) {
        this.member7445 = c;
    }
    getScrollWidth() {
        return this.scrollWidth;
    }
    setScrollWidth(scrollWidth) {
        this.scrollWidth = scrollWidth;
    }
    getScrollHeight() {
        return this.scrollHeight;
    }
    setScrollHeight(scrollHeight) {
        this.scrollHeight = scrollHeight;
    }
    member7341() {
        return this.member7448;
    }
    member7458(c) {
        this.member7448 = c;
        this.member7449 = this.member7448;
    }
    getStaticChildrenWithOptionalRenderOrder() {
        return this.member7449;
    }
    member7342(c) {
        this.member7449 = c;
    }
    member7328() {
        return this.member7450;
    }
    member7334(c) {
        this.member7450 = c;
    }
    getDynamicChildrenWithOptionalRenderOrder() {
        return this.member7451;
    }
    member7335(c) {
        this.member7451 = c;
    }
    member7330(e, d) {
        if (this.member7450 === null) {
            if (e !== 0) {
                throw new Error('1218 ' + e);
            }
            this.member7450 = new Array(a);
            this.member7451 = this.member7450;
        } else if (e > 0 && this.member7450[e] === undefined && this.member7450[e - 1] === undefined) {
            throw new Error('1219 ' + e);
        } else if (e === this.member7450.length) {
            let c = new Array(a);
            this.member7450 = this.member7450.concat(c);
            if (this.member7450 !== this.member7451) {
                c = new Array(a);
                this.member7451 = this.member7451.concat(c);
            }
        }
        this.member7450[e] = d;
        if (this.member7450 !== this.member7451) {
            this.member7451[e] = d;
        }
    }
    member7329(e, d) {
        if (this.member7450 === null) {
            return;
        }
        if (this.member7450[e] === undefined) {
            return;
        }
        if (this.member7450 !== this.member7451) {
            for (let c = 0; c < this.member7451.length; c++) {
                if (this.member7451[c] === this.member7450[e]) {
                    this.member7451[c] = undefined;
                }
            }
        }
        d.member7459(this.member7450[e]);
        this.member7450[e] = undefined;
    }
    member7336(d) {
        if (this.member7450 === null) {
            return;
        }
        const e = this.member7450 === this.member7451;
        for (let c = 0; c < this.member7450.length; c++) {
            if (this.member7450[c] !== undefined) {
                d.member7459(this.member7450[c]);
            }
            if (!e) {
                this.member7451[c] = undefined;
            }
            this.member7450[c] = undefined;
        }
    }
    destroy(d) {
        if (this.member7450 === null) {
            return;
        }
        for (let c = 0; c < this.member7450.length; c++) {
            if (this.member7450[c] === undefined) {
                continue;
            }
            d.member7459(this.member7450[c]);
            this.member7450[c].destroy();
            this.member7450[c] = undefined;
            if (this.member7450[c] !== this.member7451[c]) {
                this.member7451[c] = undefined;
            }
        }
    }
}
