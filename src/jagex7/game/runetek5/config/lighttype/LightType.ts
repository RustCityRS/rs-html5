// 858 bootstrap.bmz (module 721)
import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

export class LightType {
    private waveType: number = PointLightAnimation.member4589;
    private frequency: number = 2048;
    private amplitude: number = 2048;
    private offset: number = 0;

    getFunction() {
        return this.waveType;
    }

    getOffset() {
        return this.offset;
    }

    getAmplitude() {
        return this.amplitude;
    }

    getFrequency() {
        return this.frequency;
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1753 ');
            }
            if (opcode === 0) {
                return;
            }
            if (opcode === 1) {
                this.waveType = packet.g1();
            } else if (opcode === 2) {
                this.frequency = packet.g2();
            } else if (opcode === 3) {
                this.amplitude = packet.g2();
            } else if (opcode === 4) {
                this.offset = packet.g2s();
            }
        }
    }
}
