import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { VarBitTypeList } from './VarBitTypeList';
import { VarDomainType } from '../constants/VarDomainType';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';

// 780 obf: bootstrap.bhk
export class VarBitType {
    // 780 obf: bootstrap.bhk._gu
    readonly method_2224: () => unknown;

    // 780 obf: bootstrap.bhk.decode
    readonly decode: (arg0: Packet, arg1: typeof ConfigProvider) => boolean;

    // 780 obf: bootstrap.bhk._gy
    readonly method_2225: (arg0: number) => number;

    // 780 obf: bootstrap.bhk._gz
    readonly method_2226: (arg0: number, arg1: number) => number;

    // 780 obf: bootstrap.bhk._hc
    readonly method_181: () => unknown;

    // 780 obf: bootstrap.bhk.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: unknown;
        // 780 obf: bootstrap._gx
        field_2127: VarBitTypeList;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('631 ');
        }
        let var1: unknown;
        let var2: VarBitTypeList;
        let var3: unknown;
        let var4: number;
        let var5: number;

        var1 = arg0.myID;
        var2 = arg0.field_2127;

        this.method_2224 = () => {
            return var3;
        };
        this.decode = (arg0: Packet, arg1: typeof ConfigProvider) => {
            while (true) {
                const var1 = arg0.g1();
                if (var1 == 0) {
                    break;
                }
                if (var1 === VarBitTypeEncodingKey.BASEVAR.serialID) {
                    const var2 = arg0.g1();
                    const var3_2 = VarDomainType.getByID(var2);
                    if (var3_2 === null) {
                        throw new Error('632 ' + var2);
                    }
                    const var4_2 = arg0.gSmart2or4null();
                    var3 = arg1.method_1975(var3_2, var4_2);
                    if (var3 === null) {
                        return false;
                    }
                } else if (var1 === VarBitTypeEncodingKey.BITS.serialID) {
                    var4 = arg0.g1();
                    var5 = arg0.g1();
                } else {
                    throw new Error('633 ' + var1);
                }
            }
            return true;
        };
        this.method_2225 = (arg0: number) => {
            const var1 = var2.field_2843[var5 - var4];
            return (arg0 >> var4) & var1;
        };
        this.method_2226 = (arg0: number, arg1: number) => {
            let var1 = var2.field_2843[var5 - var4];
            if (arg1 < 0 || arg1 > var1) {
                throw new Error('634 ' + arg1 + '634 ' + var1);
            }
            var1 <<= var4;
            return (arg0 & ~var1) | ((arg1 << var4) & var1);
        };
        this.method_181 = () => {
            return var1;
        };
    }
}
