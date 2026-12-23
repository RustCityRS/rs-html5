// 858 bootstrap.cam (module 457)
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';

export class Line extends Component {
    lineWidth: number = 1;
    reverseDirection: boolean = false;

    constructor(...args: ComponentArgs) {
        super();
        this.initComponent(...args);
    }

    decodeSpecific(packet: Packet, c: number, e: number, b: number) {
        this.lineWidth = packet.g1();
        const d = packet.g4();
        this.reverseDirection = packet.g1() === 1;
        return {
            colour$1: d,
            alpha: 255
        };
    }

    resetForReuse() {
        this.lineWidth = 1;
        this.reverseDirection = false;
        this.clearComponent();
    }

    getLineWidth() {
        return this.lineWidth;
    }

    setLineWidth(b: number) {
        this.lineWidth = b;
    }

    isDirectionReversed() {
        return this.reverseDirection;
    }

    setReverseDirection(b: boolean) {
        this.reverseDirection = b;
    }
}
