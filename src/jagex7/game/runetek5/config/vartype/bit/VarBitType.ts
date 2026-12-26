import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { VarBitTypeList } from './VarBitTypeList';
import { VarDomainType } from '../constants/VarDomainType';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';

// 822 obf: bootstrap.bqd
export class VarBitType {
    // 822 obf: bootstrap.bqd._hc
    readonly method_1696: () => unknown;

    // 822 obf: bootstrap.bqd.decode
    readonly decode: (arg0: Packet, arg1: typeof ConfigProvider) => boolean;

    // 822 obf: bootstrap.bqd._hh
    readonly method_1695: (arg0: number) => number;

    // 822 obf: bootstrap.bqd._hk
    readonly method_1697: (arg0: number, arg1: number) => number;

    // 822 obf: bootstrap.bqd._hm
    readonly method_681: () => unknown;

    // 822 obf: bootstrap.bqd.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: unknown;
        // 822 obf: bootstrap._hg
        myList: VarBitTypeList;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('740 ');
        }
        let var1: unknown;
        let var2: VarBitTypeList;
        let var3: unknown;
        let var4: number;
        let var5: number;

        var1 = arg0.myID;
        var2 = arg0.myList;

        this.method_1696 = () => {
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
                        throw new Error('741 ' + var2);
                    }
                    const var4_2 = arg0.gSmart2or4null();
                    var3 = arg1.method_1858(var3_2, var4_2);
                    if (var3 === null) {
                        return false;
                    }
                } else if (var1 === VarBitTypeEncodingKey.BITS.serialID) {
                    var4 = arg0.g1();
                    var5 = arg0.g1();
                } else {
                    throw new Error('742 ' + var1);
                }
            }
            return true;
        };
        this.method_1695 = (arg0: number) => {
            const var1 = var2.field_3511[var5 - var4];
            return (arg0 >> var4) & var1;
        };
        this.method_1697 = (arg0: number, arg1: number) => {
            let var1 = var2.field_3511[var5 - var4];
            if (arg1 < 0 || arg1 > var1) {
                throw new Error('743 ' + arg1 + '743 ' + var1);
            }
            var1 <<= var4;
            return (arg0 & ~var1) | ((arg1 << var4) & var1);
        };
        this.method_681 = () => {
            return var1;
        };
    }
}
