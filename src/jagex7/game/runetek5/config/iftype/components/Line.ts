// 858 bootstrap.cam (module 457)
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';

export class Line extends Component {
    member7438: number = 1;
    member7439: boolean = false;

    constructor(...args: ComponentArgs) {
        super();
        this.initComponent(...args);
    }

    decodeSpecific(packet: Packet, c: number, e: number, b: number) {
        this.member7438 = packet.g1();
        const d = packet.g4();
        this.member7439 = packet.g1() === 1;
        return {
            colour$1: d,
            alpha: 255
        };
    }

    member6909() {
        this.member7438 = 1;
        this.member7439 = false;
        this.clearComponent();
    }

    member7440() {
        return this.member7438;
    }

    member7441(b: number) {
        this.member7438 = b;
    }

    member7442() {
        return this.member7439;
    }

    member7443(b: boolean) {
        this.member7439 = b;
    }
}
