// 858 bootstrap.bnd (module 687)
import type { VarType } from '../VarType';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';
import { VarDomainType } from '../constants/VarDomainType';

const BIT_MASKS = Array.from({ length: 32 }, (_, i) => 2 ** (i + 1) - 1);

export class VarBitType {
    private baseVar: VarType | null;
    private startBit: number;
    private endBit: number;

    constructor(private readonly id: number) {}

    getBaseVar() {
        return this.baseVar;
    }

    decode(packet: Packet, config: typeof ConfigProvider): boolean {
        while (true) {
            const code = packet.g1();
            if (code === 0) {
                break;
            }
            if (code === VarBitTypeEncodingKey.BASEVAR.serialID) {
                const baseVarDomainId = packet.g1();
                const baseVarDomain = VarDomainType.getByID(baseVarDomainId);
                if (baseVarDomain === null) {
                    throw new Error('862 ' + baseVarDomainId);
                }
                const baseVarId = packet.gSmart2or4null();
                this.baseVar = config.getVarType(baseVarDomain, baseVarId);
                if (this.baseVar === null) {
                    return false;
                }
            } else if (code === VarBitTypeEncodingKey.BITS.serialID) {
                this.startBit = packet.g1();
                this.endBit = packet.g1();
            } else {
                throw new Error('863 ' + code);
            }
        }
        return true;
    }

    getVarbitValue(base: number): number {
        const mask = BIT_MASKS[this.endBit - this.startBit];
        return (base >> this.startBit) & mask;
    }

    setVarbitValue(base: number, value: number): number {
        const max = BIT_MASKS[this.endBit - this.startBit];
        if (value < 0 || value > max) {
            throw new Error('864 ' + value + '864 ' + max);
        }
        const mask = max << this.startBit;
        return (base & ~mask) | ((value << this.startBit) & mask);
    }

    getID(): number {
        return this.id;
    }
}
