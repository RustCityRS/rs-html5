import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { VarBitTypeList } from './VarBitTypeList';
import { VarDomainType } from '../constants/VarDomainType';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';

// 855 obf: bootstrap.fg
export class VarBitType {
    // 855 obf: bootstrap.fg._hd
    readonly method_2915: () => unknown;

    // 855 obf: bootstrap.fg.decode
    readonly decode: (arg0: Packet, arg1: typeof ConfigProvider) => boolean;

    // 855 obf: bootstrap.fg._hh
    readonly method_2914: (arg0: number) => number;

    // 855 obf: bootstrap.fg._hk
    readonly method_2916: (arg0: number, arg1: number) => number;

    // 855 obf: bootstrap.fg._hm
    readonly method_358: () => unknown;

    // 855 obf: bootstrap.fg.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: unknown;
        // 855 obf: bootstrap._hg
        myList: VarBitTypeList;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('788 ');
        }
        let var1: unknown;
        let var2: VarBitTypeList;
        let var3: unknown;
        let var4: number;
        let var5: number;

        var1 = arg0.myID;
        var2 = arg0.myList;

        this.method_2915 = () => {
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
                        throw new Error('789 ' + var2);
                    }
                    const var4_2 = arg0.gSmart2or4null();
                    var3 = arg1.method_1999(var3_2, var4_2);
                    if (var3 === null) {
                        return false;
                    }
                } else if (var1 === VarBitTypeEncodingKey.BITS.serialID) {
                    var4 = arg0.g1();
                    var5 = arg0.g1();
                } else {
                    throw new Error('790 ' + var1);
                }
            }
            return true;
        };
        this.method_2914 = (arg0: number) => {
            const var1 = var2.field_3465[var5 - var4];
            return (arg0 >> var4) & var1;
        };
        this.method_2916 = (arg0: number, arg1: number) => {
            let var1 = var2.field_3465[var5 - var4];
            if (arg1 < 0 || arg1 > var1) {
                throw new Error('791 ' + arg1 + '791 ' + var1);
            }
            var1 <<= var4;
            return (arg0 & ~var1) | ((arg1 << var4) & var1);
        };
        this.method_358 = () => {
            return var1;
        };
    }
}
