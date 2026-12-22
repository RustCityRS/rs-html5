// 858 bootstrap.bnd (module 687)
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';
import { VarDomainType } from '../constants/VarDomainType';
export function VarBitType(k) {
    const h = {} as { getBaseVar: () => any; decode: typeof a; member2922: typeof e; member2925: typeof d; member682: typeof b };
    let j;
    let g;
    let baseVar;
    h.getBaseVar = function () {
        return baseVar;
    };
    let startBit;
    let endBit;
    if (k.myID !== undefined && k.myList !== undefined) {
        j = k.myID;
        g = k.myList;
    } else {
        throw new Error('861 ');
    }
    const a = function (packet, q) {
        while (true) {
            const code = packet.g1();
            if (code == 0) {
                break;
            }
            if (code === VarBitTypeEncodingKey.BASEVAR.serialID) {
                const baseVarDomainId = packet.g1();
                const baseVarDomain = VarDomainType.getByID(baseVarDomainId);
                if (baseVarDomain === null) {
                    throw new Error('862 ' + baseVarDomainId);
                }
                const baseVarId = packet.gSmart2or4null();
                baseVar = q.getVarType(baseVarDomain, baseVarId);
                if (baseVar === null) {
                    return false;
                }
            } else if (code === VarBitTypeEncodingKey.BITS.serialID) {
                startBit = packet.g1();
                endBit = packet.g1();
            } else {
                throw new Error('863 ' + code);
            }
        }
        return true;
    };
    h.decode = a;
    const e = function (n) {
        const o = g.BIT_RANGE[endBit - startBit];
        return (n >> startBit) & o;
    };
    h.member2922 = e;
    const d = function (n, q) {
        let o = g.BIT_RANGE[endBit - startBit];
        if (q < 0 || q > o) {
            throw new Error('864 ' + q + '864 ' + o);
        }
        o <<= startBit;
        return (n & ~o) | ((q << startBit) & o);
    };
    h.member2925 = d;
    const b = function () {
        return j;
    };
    h.member682 = b;
    k = undefined;
    return h;
}
