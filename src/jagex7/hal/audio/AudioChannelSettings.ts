import { AudioChannelConstants } from './AudioChannelConstants';

// 783 obf: bootstrap.bvw
export interface AudioChannelSettings {
    // 783 obf: bootstrap.bvw._ind
    field_1442: number[];
    // 783 obf: bootstrap.bvw._inf
    field_1443: number;
    // 783 obf: bootstrap.bvw._ing
    field_1444: number[];
    // 783 obf: bootstrap.bvw._ini
    field_1441: number;

    // 783 obf: bootstrap.bvw._inj
    method_1529: () => void;

    // 783 obf: bootstrap.bvw._ink
    method_1530: (arg0: number) => void;
}

// 783 obf: bootstrap.bvw.a
// 783 obf: bootstrap.bvw
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1529(): void {
            var2[AudioChannelConstants.field_1428] = 0;
            var2[AudioChannelConstants.field_1429] = 100;
            var2[AudioChannelConstants.field_1430] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1442 = var2;
            var1.field_1443 = var3;
            var1.field_1444 = var4;
            var1.field_1441 = var5;
        },

        method_1530(arg0: number): void {
            var1.field_1441 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
