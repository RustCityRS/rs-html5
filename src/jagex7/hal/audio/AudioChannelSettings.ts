import { AudioChannelConstants } from './AudioChannelConstants';

// 854 obf: bootstrap.mf
export interface AudioChannelSettings {
    // 854 obf: bootstrap.mf._ixp
    field_1436: number[];
    // 854 obf: bootstrap.mf._ixq
    field_1437: number;
    // 854 obf: bootstrap.mf._ixs
    field_1438: number[];
    // 854 obf: bootstrap.mf._ixu
    field_1439: number;

    // 854 obf: bootstrap.mf._ixv
    method_1368: () => void;

    // 854 obf: bootstrap.mf._ixx
    method_1369: (arg0: number) => void;
}

// 854 obf: bootstrap.mf.a
// 854 obf: bootstrap.mf
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1368(): void {
            var2[AudioChannelConstants.field_1106] = 0;
            var2[AudioChannelConstants.field_1107] = 100;
            var2[AudioChannelConstants.field_1108] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1436 = var2;
            var1.field_1437 = var3;
            var1.field_1438 = var4;
            var1.field_1439 = var5;
        },

        method_1369(arg0: number): void {
            var1.field_1439 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
