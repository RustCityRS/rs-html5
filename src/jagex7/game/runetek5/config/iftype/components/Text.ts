// 858 bootstrap.bvw (module 459)
import type { FontProvider } from '../../../../../client/draw/FontProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';

export class Text extends Component {
    member7460: number;
    fontMono: boolean;
    member7462: string;
    member7463: number;
    member7464: number;
    member7465: number;
    member7466: boolean;
    member7467: number;
    member7468: boolean;
    member6896: number;
    member6897: number;
    member6899: boolean;
    member7484: boolean | undefined;

    constructor(...args: ComponentArgs) {
        super();
        this.member6885();
        this.initComponent(...args);
    }

    member6885() {
        this.member7460 = -1;
        this.fontMono = true;
        this.member7462 = '';
        this.member7463 = 0;
        this.member7464 = 0;
        this.member7465 = 0;
        this.member7466 = false;
        this.member7467 = 0;
        this.member7468 = false;
        this.member6896 = -1;
        this.member6897 = 0;
        this.member6899 = false;
    }

    member6909() {
        this.member6885();
        this.clearComponent();
    }

    decodeSpecific(packet: Packet, c: number, e: number, b: number) {
        this.member7460 = packet.gSmart2or4null();
        if (c >= 2) {
            this.fontMono = packet.g1() === 1;
        }
        this.member7462 = packet.gjstr();
        this.member7463 = packet.g1();
        this.member7464 = packet.g1();
        this.member7465 = packet.g1();
        this.member7466 = packet.g1() === 1;
        const d = packet.g4();
        const h = 255 - packet.g1();
        if (c >= 0) {
            this.member7467 = packet.g1();
        }
        return {
            colour$1: d,
            alpha: h
        };
    }

    member7469() {
        return this.member7460;
    }

    member7470(b: number) {
        this.member7460 = b;
    }

    isFontMono() {
        return this.fontMono;
    }

    setFontMono(b: boolean) {
        this.fontMono = b;
    }

    getText() {
        return this.member7462;
    }

    setText(b: string) {
        this.member7462 = b;
    }

    member7473() {
        return this.member7463;
    }

    member7474(b: number) {
        this.member7463 = b;
    }

    member7475() {
        return this.member7464;
    }

    member7476(b: number) {
        this.member7464 = b;
    }

    member7477() {
        return this.member7465;
    }

    member7478(b: number) {
        this.member7465 = b;
    }

    member7479() {
        return this.member7466;
    }

    member7480(b: boolean) {
        this.member7466 = b;
    }

    member7481() {
        return this.member7467;
    }

    member7482(b: number) {
        this.member7467 = b;
    }

    member7483(b: boolean) {
        this.member7484 = b;
    }

    member7485() {
        return this.member7484;
    }

    getObjId() {
        return this.member6896;
    }

    member6926(b: number) {
        this.member6896 = b;
    }

    getObjCount() {
        return this.member6897;
    }

    member6928(b: number) {
        this.member6897 = b;
    }

    member3610(b: typeof FontProvider) {
        return b.member3610(this.member7460);
    }
}
