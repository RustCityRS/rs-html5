// 858 bootstrap.bbh (module 727)
import { vec3 } from '../../../../glMatrix/vec3';
import { mat4 } from '../../../../glMatrix/mat4';
import { CameraEffectType } from './CameraEffectType';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { ShakeMode } from './ShakeMode';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';

export class OldShake {
    private readonly axisZ: number[] = [0, 0, 1];
    private readonly direction: Float32Array<ArrayBuffer>;
    private readonly horizontal: Float32Array<ArrayBuffer>;
    private readonly rotationMatrix: Float32Array<ArrayBuffer>;
    private readonly effectType: number;

    private readonly id: number;
    private readonly mode: number;
    private readonly amplitude: number;
    private readonly frequency: number;

    private position: number;

    private readonly randomRange: number;

    constructor(options: { mode: number; amplitude: number; frequency: number; position: number; random: number }) {
        this.direction = vec3.create();
        this.horizontal = vec3.create();
        this.rotationMatrix = mat4.create();
        this.effectType = CameraEffectType.LEGACY_SHAKE;
        this.id = options.mode;
        if (options.mode === ShakeMode.ROTATE_Z) {
            throw new Error('1329 ');
        }
        this.mode = options.mode;
        this.amplitude = options.amplitude;
        this.frequency = options.frequency;
        this.position = options.position;
        this.randomRange = options.random;
    }

    getEffectType() {
        return this.effectType;
    }

    getEffectId() {
        return this.id;
    }

    update(r: number) {
        this.position += r / GameShell.member3542;
    }

    apply(r: Float32Array) {
        let t = Math.sin(this.position * (this.frequency / 100)) * this.amplitude;
        t += Math.random() * (this.randomRange * 2 + 1) - this.randomRange;
        const shakeMode = this.mode;
        if (shakeMode === ShakeMode.TRANSLATE_X) {
            this.direction[0] = t;
            this.direction[1] = 0;
            this.direction[2] = 0;
            mat4.translate(r, this.direction);
        } else if (shakeMode === ShakeMode.TRANSLATE_Y) {
            this.direction[0] = 0;
            this.direction[1] = t;
            this.direction[2] = 0;
            mat4.translate(r, this.direction);
        } else if (shakeMode === ShakeMode.TRANSLATE_Z) {
            this.direction[0] = 0;
            this.direction[1] = 0;
            this.direction[2] = t;
            mat4.translate(r, this.direction);
        } else if (shakeMode === ShakeMode.LEGACY_ROTATE_Y) {
            t = AngleConversion.normaliseAngle(t);
            mat4.toRotationMat(r, this.rotationMatrix);
            mat4.multiplyVec3(this.rotationMatrix, this.axisZ, this.direction);
            vec3.normalize(this.direction);
            vec3.set(this.direction, this.horizontal);
            this.horizontal[1] = 0;
            vec3.normalize(this.horizontal);
            const s = Math.acos(vec3.dot(this.horizontal, this.direction)) - t;
            if (s < Math.PI / 8) {
                t -= Math.PI / 8 - s;
            }
            if (s > (3 * Math.PI) / 8) {
                t += s - (3 * Math.PI) / 8;
            }
            mat4.rotateX(r, t);
        } else if (shakeMode === ShakeMode.LEGACY_ROTATE_X) {
            t = AngleConversion.normaliseAngle(t);
            mat4.rotateY(r, t);
        }
    }
}
