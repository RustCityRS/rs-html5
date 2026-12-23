// 858 bootstrap.bpj (module 778)
import type { Packet } from '../../../../bytepacking/Packet';
import { getConfigParam, readParams, type ConfigParams } from '../ConfigDecode';

export class StructType {
    private params: ConfigParams | null = null;

    getParam(id: number, fallback: number): number {
        return getConfigParam(this.params, id, fallback);
    }

    getStringParam(id: number, fallback: string): string {
        return getConfigParam(this.params, id, fallback);
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1087 ');
            }
            if (opcode === 0) {
                return;
            }
            if (opcode === 249) {
                this.params = readParams(packet, this.params);
            }
        }
    }
}
