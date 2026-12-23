// 858 bootstrap.bvw (module 459)
import type { FontProvider } from '../../../../../client/draw/FontProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';

export class Text extends Component {
    fontId: number;
    fontMono: boolean;
    member7462: string;
    lineHeight: number;
    horizontalAlignment: number;
    verticalAlignment: number;
    textShadow: boolean;
    maxLines: number;
    member7468: boolean;
    objId: number;
    objCount: number;
    wearColours: boolean;
    antiMacro: boolean | undefined;

    constructor(...args: ComponentArgs) {
        super();
        this.resetDefaults();
        this.initComponent(...args);
    }

    resetDefaults() {
        this.fontId = -1;
        this.fontMono = true;
        this.member7462 = '';
        this.lineHeight = 0;
        this.horizontalAlignment = 0;
        this.verticalAlignment = 0;
        this.textShadow = false;
        this.maxLines = 0;
        this.member7468 = false;
        this.objId = -1;
        this.objCount = 0;
        this.wearColours = false;
    }

    resetForReuse() {
        this.resetDefaults();
        this.clearComponent();
    }

    decodeSpecific(packet: Packet, c: number, e: number, b: number) {
        this.fontId = packet.gSmart2or4null();
        if (c >= 2) {
            this.fontMono = packet.g1() === 1;
        }
        this.member7462 = packet.gjstr();
        this.lineHeight = packet.g1();
        this.horizontalAlignment = packet.g1();
        this.verticalAlignment = packet.g1();
        this.textShadow = packet.g1() === 1;
        const d = packet.g4();
        const h = 255 - packet.g1();
        if (c >= 0) {
            this.maxLines = packet.g1();
        }
        return {
            colour$1: d,
            alpha: h
        };
    }

    getFontId() {
        return this.fontId;
    }

    setFontId(b: number) {
        this.fontId = b;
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

    getLineHeight() {
        return this.lineHeight;
    }

    setLineHeight(b: number) {
        this.lineHeight = b;
    }

    getHorizontalAlignment() {
        return this.horizontalAlignment;
    }

    setHorizontalAlignment(b: number) {
        this.horizontalAlignment = b;
    }

    getVerticalAlignment() {
        return this.verticalAlignment;
    }

    setVerticalAlignment(b: number) {
        this.verticalAlignment = b;
    }

    hasTextShadow() {
        return this.textShadow;
    }

    setTextShadow(b: boolean) {
        this.textShadow = b;
    }

    getMaxLines() {
        return this.maxLines;
    }

    setMaxLines(b: number) {
        this.maxLines = b;
    }

    setAntiMacro(b: boolean) {
        this.antiMacro = b;
    }

    isAntiMacroEnabled() {
        return this.antiMacro;
    }

    getObjId() {
        return this.objId;
    }

    setObjId(b: number) {
        this.objId = b;
    }

    getObjCount() {
        return this.objCount;
    }

    setObjCount(b: number) {
        this.objCount = b;
    }

    member3610(b: typeof FontProvider) {
        return b.member3610(this.fontId);
    }
}
