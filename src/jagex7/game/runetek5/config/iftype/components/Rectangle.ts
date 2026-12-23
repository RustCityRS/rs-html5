// 858 bootstrap.bvm (module 455)
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';

export class Rectangle extends Component {
    member7350: boolean = false;

    constructor(...args: ComponentArgs) {
        super();
        this.initComponent(...args);
    }

    resetForReuse() {
        this.member7350 = false;
        this.clearComponent();
    }

    decodeSpecific(packet: Packet, c: number, e: number, b: number) {
        const d = packet.g4();
        this.member7350 = packet.g1() === 1;
        const h = 255 - packet.g1();
        return {
            colour$1: d,
            alpha: h
        };
    }

    member7351(b: boolean) {
        this.member7350 = b;
    }

    member7352() {
        return this.member7350;
    }
}
