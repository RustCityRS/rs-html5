import type { VarType } from '../VarType';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { VarBitTypeList } from './VarBitTypeList';
import { VarDomainType } from '../constants/VarDomainType';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';

// 858 obf: bootstrap.bnd
export class VarBitType {
    // 858 obf: bootstrap.bnd._gx
    readonly getBaseVar: () => VarType | null | undefined;

    // 858 obf: bootstrap.bnd.decode
    readonly decode: (arg0: Packet, arg1: typeof ConfigProvider) => boolean;

    // 858 obf: bootstrap.bnd._hc
    readonly getVarbitValue: (arg0: number) => number;

    // 858 obf: bootstrap.bnd._hd
    readonly setVarbitValue: (arg0: number, arg1: number) => number;

    // 858 obf: bootstrap.bnd._he
    readonly method_87: () => unknown;

    // 858 obf: bootstrap.bnd.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: VarBitTypeList;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('861 ');
        }
        let var1: number;
        let var2: VarBitTypeList;
        let var3: VarType | null | undefined;
        let var4: number;
        let var5: number;

        var1 = arg0.myID;
        var2 = arg0.myList;

        this.getBaseVar = () => {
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
                        throw new Error('862 ' + var2);
                    }
                    const var4_2 = arg0.gSmart2or4null();
                    var3 = arg1.getVarType(var3_2, var4_2);
                    if (var3 === null) {
                        return false;
                    }
                } else if (var1 === VarBitTypeEncodingKey.BITS.serialID) {
                    var4 = arg0.g1();
                    var5 = arg0.g1();
                } else {
                    throw new Error('863 ' + var1);
                }
            }
            return true;
        };
        this.getVarbitValue = (arg0: number) => {
            const var1 = var2.BIT_RANGE[var5 - var4];
            return (arg0 >> var4) & var1;
        };
        this.setVarbitValue = (arg0: number, arg1: number) => {
            let var1 = var2.BIT_RANGE[var5 - var4];
            if (arg1 < 0 || arg1 > var1) {
                throw new Error('864 ' + arg1 + '864 ' + var1);
            }
            var1 <<= var4;
            return (arg0 & ~var1) | ((arg1 << var4) & var1);
        };
        this.method_87 = () => {
            return var1;
        };
    }
}
