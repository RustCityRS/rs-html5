// 858 f.dfv, g.enl, bootstrap.byj (module 74)
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { RT7Core } from '../RT7Core';
import type { EffectId } from './EffectId';

export interface EffectParameters {
    rt7Core: typeof RT7Core;
}
export interface EffectTransition<T = number[]> {
    current: T;
    startTime: number;
    start: T;
    endTime: number;
    target: T;
}

export interface EffectContext {
    shadowMapViewMatrix?: Float32Array;
    shadowMapProjMatrix?: Float32Array;
    projectionMatrix?: Float32Array;
    inverseProjection?: Float32Array;
}
interface EffectSnapshot {
    enabled: boolean;
}

export interface EffectInstance {
    enable(): void;
    disable(): void;
    isEnabled(): boolean;
    isNeutral(): boolean;
    beginEffect(context?: EffectContext): void;
    endEffect(context?: EffectContext): void;
    member522(): boolean;
    reset(): void;
    saveState(state: Partial<Record<EffectId, EffectSnapshot>>): void;
    loadState(state: Partial<Record<EffectId, EffectSnapshot>>): void;
    enableInner?(): void;
    disableInner?(): void;
    isNeutralInner?(): boolean;
    beginInner?(context?: EffectContext): void;
    endInner?(context?: EffectContext): void;
    clearInner?(): void;
    saveStateInner?(state: EffectSnapshot): void;
    loadStateInner?(state: EffectSnapshot): void;
    member583?(): void;
    bind?(program: GLProgram): void;
    mainLogic?(tick: number): void;
}

export class Effect implements EffectInstance {
    private enabled = false;
    private active = false;

    private readonly id: EffectId;

    enableInner?(): void;
    disableInner?(): void;
    isNeutralInner?(): boolean;
    beginInner?(context?: EffectContext): void;
    endInner?(context?: EffectContext): void;
    clearInner?(): void;
    saveStateInner?(state: EffectSnapshot): void;
    loadStateInner?(state: EffectSnapshot): void;

    constructor({ member526: id }: { member526: EffectId }) {
        this.id = id;
    }

    enable() {
        if (!this.enabled) {
            this.enabled = true;
            if (this.enableInner !== undefined) {
                this.enableInner();
            }
        }
    }

    disable() {
        if (this.enabled) {
            this.enabled = false;
            if (this.disableInner !== undefined) {
                this.disableInner();
            }
        }
    }

    isEnabled() {
        return this.enabled;
    }

    isNeutral() {
        if (this.isNeutralInner !== undefined) {
            return this.isNeutralInner();
        } else {
            return false;
        }
    }

    beginEffect(h?: EffectContext) {
        this.active = true;
        if (this.beginInner !== undefined) {
            this.beginInner(h);
        }
    }

    endEffect(h?: EffectContext) {
        this.active = false;
        if (this.endInner !== undefined) {
            this.endInner(h);
        }
    }

    member522() {
        return this.active;
    }

    reset() {
        this.enabled = false;
        this.active = false;
        if (this.clearInner !== undefined) {
            this.clearInner();
        }
    }

    saveState(i: Partial<Record<EffectId, EffectSnapshot>>) {
        const h = { enabled: this.enabled };
        if (this.saveStateInner !== undefined) {
            this.saveStateInner(h);
        }
        i[this.id] = h;
    }

    loadState(i: Partial<Record<EffectId, EffectSnapshot>>) {
        const h = i[this.id];
        this.enabled = h.enabled;
        if (this.loadStateInner !== undefined) {
            this.loadStateInner(h);
        }
    }
}
