// 858 bootstrap.bqm (module 575)
import type { Packet } from '../../../../bytepacking/Packet';
import { CameraEffectType } from './CameraEffectType';
import { mat4 } from '../../../../glMatrix/mat4';

export class ZTilt {
    private readonly effectType: number;

    private readonly id: number;

    private angle: number;

    constructor(options: { id: number; angle?: number; packet?: Packet }) {
        this.effectType = CameraEffectType.Z_TILT;
        this.id = options.id;
        if (options.angle !== undefined) {
            this.angle = options.angle;
        } else if (options.packet !== undefined) {
            this.angle = options.packet.gFloat();
        } else {
            throw new Error('964 ');
        }
    }

    getEffectType() {
        return this.effectType;
    }

    getEffectId() {
        return this.id;
    }

    setAngle(h: number) {
        this.angle = h;
    }

    update(h: number) {}

    apply(h: Float32Array) {
        mat4.rotateZ(h, this.angle);
    }

    decode(packet: Packet) {
        this.angle = packet.gFloat();
    }
}
