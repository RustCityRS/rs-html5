import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { VarBitTypeList } from './VarBitTypeList';
import { VarDomainType } from '../constants/VarDomainType';
import { VarBitTypeEncodingKey } from './VarBitTypeEncodingKey';

// 789 obf: bootstrap.bot
export class VarBitType {
    // 789 obf: bootstrap.bot._gz
    readonly method_1640: () => unknown;

    // 789 obf: bootstrap.bot.decode
    readonly decode: (arg0: Packet, arg1: typeof ConfigProvider) => boolean;

    // 789 obf: bootstrap.bot._hf
    readonly method_1639: (arg0: number) => number;

    // 789 obf: bootstrap.bot._hh
    readonly method_1642: (arg0: number, arg1: number) => number;

    // 789 obf: bootstrap.bot._hj
    readonly method_741: () => unknown;

    // 789 obf: bootstrap.bot.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: unknown;
        // 789 obf: bootstrap._he
        field_1624: VarBitTypeList;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('445 ');
        }
        let var1: unknown;
        let var2: VarBitTypeList;
        let var3: unknown;
        let var4: number;
        let var5: number;

        var1 = arg0.myID;
        var2 = arg0.field_1624;

        this.method_1640 = () => {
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
                        throw new Error('446 ' + var2);
                    }
                    const var4_2 = arg0.gSmart2or4null();
                    var3 = arg1.method_1829(var3_2, var4_2);
                    if (var3 === null) {
                        return false;
                    }
                } else if (var1 === VarBitTypeEncodingKey.BITS.serialID) {
                    var4 = arg0.g1();
                    var5 = arg0.g1();
                } else {
                    throw new Error('447 ' + var1);
                }
            }
            return true;
        };
        this.method_1639 = (arg0: number) => {
            const var1 = var2.field_3885[var5 - var4];
            return (arg0 >> var4) & var1;
        };
        this.method_1642 = (arg0: number, arg1: number) => {
            let var1 = var2.field_3885[var5 - var4];
            if (arg1 < 0 || arg1 > var1) {
                throw new Error('448 ' + arg1 + '448 ' + var1);
            }
            var1 <<= var4;
            return (arg0 & ~var1) | ((arg1 << var4) & var1);
        };
        this.method_741 = () => {
            return var1;
        };
    }
}
