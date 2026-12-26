import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { VarBitTypeList } from './VarBitTypeList';
import { VarDomainType } from '../constants/VarDomainType';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';

// 783 obf: bootstrap.bmn
export class VarBitType {
    // 783 obf: bootstrap.bmn._gy
    readonly method_2310: () => unknown;

    // 783 obf: bootstrap.bmn.decode
    readonly decode: (arg0: Packet, arg1: typeof ConfigProvider) => boolean;

    // 783 obf: bootstrap.bmn._he
    readonly method_2309: (arg0: number) => number;

    // 783 obf: bootstrap.bmn._hf
    readonly method_2311: (arg0: number, arg1: number) => number;

    // 783 obf: bootstrap.bmn._hg
    readonly method_1154: () => unknown;

    // 783 obf: bootstrap.bmn.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: unknown;
        // 783 obf: bootstrap._hc
        field_169: VarBitTypeList;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('907 ');
        }
        let var1: unknown;
        let var2: VarBitTypeList;
        let var3: unknown;
        let var4: number;
        let var5: number;

        var1 = arg0.myID;
        var2 = arg0.field_169;

        this.method_2310 = () => {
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
                        throw new Error('908 ' + var2);
                    }
                    const var4_2 = arg0.gSmart2or4null();
                    var3 = arg1.method_1884(var3_2, var4_2);
                    if (var3 === null) {
                        return false;
                    }
                } else if (var1 === VarBitTypeEncodingKey.BITS.serialID) {
                    var4 = arg0.g1();
                    var5 = arg0.g1();
                } else {
                    throw new Error('909 ' + var1);
                }
            }
            return true;
        };
        this.method_2309 = (arg0: number) => {
            const var1 = var2.field_3908[var5 - var4];
            return (arg0 >> var4) & var1;
        };
        this.method_2311 = (arg0: number, arg1: number) => {
            let var1 = var2.field_3908[var5 - var4];
            if (arg1 < 0 || arg1 > var1) {
                throw new Error('910 ' + arg1 + '910 ' + var1);
            }
            var1 <<= var4;
            return (arg0 & ~var1) | ((arg1 << var4) & var1);
        };
        this.method_1154 = () => {
            return var1;
        };
    }
}
