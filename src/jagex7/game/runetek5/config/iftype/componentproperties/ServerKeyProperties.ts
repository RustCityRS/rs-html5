// 858 bootstrap.bsd (module 424)
import type { Packet } from '../../../../../bytepacking/Packet';

// Slots 0–9 invoke ordinary operations. Slot 10 invokes the target operation.
const KEY_SLOTS = 11;
type KeyBindings = Array<number[] | undefined>;

export class ServerKeyProperties {
    private keyEnabled = false;
    private charEnabled = false;

    opKey: KeyBindings = new Array(KEY_SLOTS);
    opKeyModifier: KeyBindings = new Array(KEY_SLOTS);

    readonly opKeyRate = new Int32Array(KEY_SLOTS);

    opKeyRepeatCycle: Int32Array | null = null;

    readonly opKeyDelay = new Int32Array(KEY_SLOTS);

    opKeyChar: Array<number | undefined> = new Array(KEY_SLOTS);

    readonly member6528: null = null;

    static decode(packet: Packet): ServerKeyProperties | undefined {
        let header = packet.g1();
        if (header === 0) {
            return undefined;
        }
        const properties = new ServerKeyProperties();
        while (header !== 0) {
            // A one-based operation number shares the header with the high bits of the rate.
            const slot = (header >>> 4) - 1;
            const rate = ((header & 0xf) << 8) | packet.g1();
            const key = packet.g1s();
            const modifier = packet.g1s();
            properties.opKeyRate[slot] = rate === 0xfff ? -1 : rate;
            properties.opKey[slot] = [key];
            properties.opKeyModifier[slot] = [modifier];
            if (key !== 0) {
                properties.keyEnabled = true;
            }
            header = packet.g1();
        }
        return properties.keyEnabled ? properties : undefined;
    }

    opKeyEnabled(): boolean {
        return this.keyEnabled;
    }

    setOpKeyEnabled(enabled: boolean): void {
        this.keyEnabled = enabled;
    }

    getOpKey(): KeyBindings {
        return this.opKey;
    }

    setOpKey(keys: KeyBindings): void {
        this.opKey = keys;
    }

    getOpKeyModifiers(): KeyBindings {
        return this.opKeyModifier;
    }

    setOpKeyModifier(modifiers: KeyBindings): void {
        this.opKeyModifier = modifiers;
    }

    getOpKeyRate(): Int32Array {
        return this.opKeyRate;
    }

    getOpKeyRepeatCycle(): Int32Array | null {
        return this.opKeyRepeatCycle;
    }

    setOpKeyRepeatCycle(cycles: Int32Array | null): void {
        this.opKeyRepeatCycle = cycles;
    }

    getOpKeyDelay(): Int32Array {
        return this.opKeyDelay;
    }

    getOpKeyChar(): Array<number | undefined> {
        return this.opKeyChar;
    }

    setOpKeyChar(chars: Array<number | undefined>): void {
        this.opKeyChar = chars;
    }

    opCharEnabled(): boolean {
        return this.charEnabled;
    }

    setOpCharEnabled(enabled: boolean): void {
        this.charEnabled = enabled;
    }
}
