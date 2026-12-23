// 858 bootstrap.bzu (module 570)
import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEffectType } from './CameraEffectType';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { ShakeMode } from './ShakeMode';
import { mat4 } from '../../../../glMatrix/mat4';

export class Shake {
    private readonly translation: Float32Array<ArrayBuffer>;
    private readonly effectType: number;

    private readonly id: number;

    private mode: number | undefined;
    private amplitude: number | undefined;
    private frequency: number | undefined;
    private phase: number = 0;

    constructor(options: { id: number; mode?: number; amplitude?: number; frequency?: number; packet?: Packet }) {
        this.translation = vec3.create();
        this.effectType = CameraEffectType.SHAKE;
        this.id = options.id;
        if (options.mode !== undefined && options.amplitude !== undefined && options.frequency !== undefined) {
            this.mode = options.mode;
            this.amplitude = options.amplitude;
            this.frequency = options.frequency;
        } else if (options.packet !== undefined) {
            this.decode(options.packet);
        } else {
            throw new Error('1348 ');
        }
    }

    getEffectType() {
        return this.effectType;
    }

    getEffectId() {
        return this.id;
    }

    update(n: number) {
        this.phase += (this.frequency * n) / GameShell.member3542;
    }

    apply(n: Float32Array) {
        const o = Math.sin(this.phase) * this.amplitude;
        const shakeMode = this.mode;
        if (shakeMode === ShakeMode.TRANSLATE_X) {
            this.translation[0] = o;
            this.translation[1] = 0;
            this.translation[2] = 0;
            mat4.translate(n, this.translation);
        } else if (shakeMode === ShakeMode.TRANSLATE_Y) {
            this.translation[0] = 0;
            this.translation[1] = o;
            this.translation[2] = 0;
            mat4.translate(n, this.translation);
        } else if (shakeMode === ShakeMode.TRANSLATE_Z) {
            this.translation[0] = 0;
            this.translation[1] = 0;
            this.translation[2] = o;
            mat4.translate(n, this.translation);
        } else if (shakeMode === ShakeMode.ROTATE_X) {
            mat4.rotateX(n, o);
        } else if (shakeMode === ShakeMode.ROTATE_Y) {
            mat4.rotateY(n, o);
        } else if (shakeMode === ShakeMode.ROTATE_Z) {
            mat4.rotateZ(n, o);
        }
    }

    decode(packet: Packet) {
        this.mode = packet.g1();
        this.amplitude = packet.gFloat();
        this.frequency = packet.gFloat();
    }
}
