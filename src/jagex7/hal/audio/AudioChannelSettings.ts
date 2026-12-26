import { AudioChannelConstants } from './AudioChannelConstants';

// 789 obf: bootstrap.rw
export interface AudioChannelSettings {
    // 789 obf: bootstrap.rw._ipa
    field_1217: number[];
    // 789 obf: bootstrap.rw._ipb
    field_1218: number;
    // 789 obf: bootstrap.rw._ipc
    field_1219: number[];
    // 789 obf: bootstrap.rw._ipd
    field_1220: number;

    // 789 obf: bootstrap.rw._ipe
    method_1134: () => void;

    // 789 obf: bootstrap.rw._ipf
    method_1135: (arg0: number) => void;
}

// 789 obf: bootstrap.rw.a
// 789 obf: bootstrap.rw
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1134(): void {
            var2[AudioChannelConstants.field_1154] = 0;
            var2[AudioChannelConstants.field_1155] = 100;
            var2[AudioChannelConstants.field_1156] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1217 = var2;
            var1.field_1218 = var3;
            var1.field_1219 = var4;
            var1.field_1220 = var5;
        },

        method_1135(arg0: number): void {
            var1.field_1220 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
