// 858 f.eaj, g.fdd, bootstrap.bdk (module 29)
import { EffectType } from './EffectType';

/** Shader options indexed by EffectType. Cache keys use both packed flags and their text form. */
export class EffectList {
    member296 = false;
    stringDirty = true;
    flagsDirty = true;
    str = '';

    readonly flags: Uint32Array;
    readonly effectList$0: number[];

    constructor(initial?: readonly EffectType[]) {
        this.flags = new Uint32Array(((EffectType.effectCount / 32) | 0) + 1);
        this.effectList$0 = new Array(EffectType.effectCount);
        this.reset();
        if (initial !== undefined) {
            for (const type of initial) {
                this.enable(type);
            }
        }
    }

    copyState(destination: EffectList): void {
        for (let i = 0; i < this.effectList$0.length; i++) {
            destination.effectList$0[i] = this.effectList$0[i];
        }
    }

    member303(other: EffectList): boolean {
        const ownFlags = this.getFlags();
        const otherFlags = other.getFlags();
        for (let word = 0; word < ownFlags.length; word++) {
            if (ownFlags[word] !== otherFlags[word]) {
                return false;
            }
        }
        return true;
    }

    computeFlags(): void {
        this.flags.fill(0);
        for (let index = 0; index < this.effectList$0.length; index++) {
            const word = (index / 32) | 0;
            const bit = index - word * 32;
            if (this.isEnabled(index)) {
                this.flags[word] |= 1 << bit;
            }
        }
    }

    toString(): string {
        if (this.stringDirty) {
            this.str = this.effectList$0.join('');
            this.stringDirty = false;
        }
        return this.str;
    }

    getFlags(): Uint32Array {
        if (this.flagsDirty) {
            this.computeFlags();
            this.flagsDirty = false;
        }
        return this.flags;
    }

    fromString(encoded: string): boolean {
        for (let i = 0; i < encoded.length; i++) {
            this.effectList$0[i] = encoded.charAt(i) === '1' ? 1 : 0;
        }
        return true;
    }

    derive(additions?: readonly EffectType[], mark?: boolean): EffectList {
        const derived = new EffectList();
        this.copyState(derived);
        if (additions !== undefined) {
            for (const type of additions) {
                derived.enable(type);
            }
        }
        if (mark === true) {
            derived.member296 = true;
        }
        return derived;
    }

    enable(type: EffectType): void {
        this.effectList$0[type] = 1;
        this.stringDirty = true;
        this.flagsDirty = true;
    }

    disable(type: EffectType): void {
        this.effectList$0[type] = 0;
        this.stringDirty = true;
        this.flagsDirty = true;
    }

    isEnabled(type: number): boolean {
        return this.effectList$0[type] === 1;
    }

    isDisabled(type: EffectType): boolean {
        return this.effectList$0[type] === 0;
    }

    reset(): void {
        for (let index = 0; index < this.effectList$0.length; index++) {
            this.disable(index as EffectType);
        }
    }
}
