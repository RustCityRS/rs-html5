// 858 bootstrap.er (module 458)
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';

const a = 50;

export class Layer extends Component {
    scrollX: number = 0;
    scrollY: number = 0;
    scrollWidth: number = 0;
    scrollHeight: number = 0;
    member7448: (Component | undefined)[] | null = null;
    member7449: (Component | undefined)[] | null = null;
    member7450: (Component | undefined)[] | null = null;
    member7451: (Component | undefined)[] | null = null;

    constructor(...args: ComponentArgs) {
        super();
        this.initComponent(...args);
    }

    decodeSpecific(packet: Packet, c: number) {
        let d: boolean;

        this.scrollWidth = packet.g2();
        this.scrollHeight = packet.g2();
        if (c === -1) {
            d = packet.g1() === 1;
        }
        return {
            colour$1: 0,
            alpha: 255,
            clickthrough: d
        };
    }

    getScrollX() {
        return this.scrollX;
    }

    setScrollX(c: number) {
        this.scrollX = c;
    }

    getScrollY() {
        return this.scrollY;
    }

    setScrollY(c: number) {
        this.scrollY = c;
    }

    getScrollWidth() {
        return this.scrollWidth;
    }

    setScrollWidth(scrollWidth: number) {
        this.scrollWidth = scrollWidth;
    }

    getScrollHeight() {
        return this.scrollHeight;
    }

    setScrollHeight(scrollHeight: number) {
        this.scrollHeight = scrollHeight;
    }

    member7341() {
        return this.member7448;
    }

    member7458(c: Component[]) {
        this.member7448 = c;
        this.member7449 = this.member7448;
    }

    getStaticChildrenWithOptionalRenderOrder() {
        return this.member7449;
    }

    member7342(c: Component[]) {
        this.member7449 = c;
    }

    member7328() {
        return this.member7450;
    }

    member7334(c: Component[]) {
        this.member7450 = c;
    }

    getDynamicChildrenWithOptionalRenderOrder() {
        return this.member7451;
    }

    member7335(c: Component[]) {
        this.member7451 = c;
    }

    member7330(e: number, d: Component) {
        if (this.member7450 === null) {
            if (e !== 0) {
                throw new Error('1218 ' + e);
            }
            this.member7450 = new Array(a);
            this.member7451 = this.member7450;
        } else if (e > 0 && this.member7450[e] === undefined && this.member7450[e - 1] === undefined) {
            throw new Error('1219 ' + e);
        } else if (e === this.member7450.length) {
            let c = new Array<Component>(a);
            this.member7450 = this.member7450.concat(c);
            if (this.member7450 !== this.member7451) {
                c = new Array<Component>(a);
                this.member7451 = this.member7451.concat(c);
            }
        }
        this.member7450[e] = d;
        if (this.member7450 !== this.member7451) {
            this.member7451[e] = d;
        }
    }

    member7329(e: number, d: typeof ComponentPool) {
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
        d.releaseComponent(this.member7450[e]);
        this.member7450[e] = undefined;
    }

    member7336(d: typeof ComponentPool) {
        if (this.member7450 === null) {
            return;
        }
        const e = this.member7450 === this.member7451;
        for (let c = 0; c < this.member7450.length; c++) {
            if (this.member7450[c] !== undefined) {
                d.releaseComponent(this.member7450[c]);
            }
            if (!e) {
                this.member7451[c] = undefined;
            }
            this.member7450[c] = undefined;
        }
    }

    destroy(d?: typeof ComponentPool) {
        if (this.member7450 === null) {
            return;
        }
        for (let c = 0; c < this.member7450.length; c++) {
            if (this.member7450[c] === undefined) {
                continue;
            }
            d.releaseComponent(this.member7450[c]);
            this.member7450[c].destroy();
            this.member7450[c] = undefined;
            if (this.member7450[c] !== this.member7451[c]) {
                this.member7451[c] = undefined;
            }
        }
    }
}
