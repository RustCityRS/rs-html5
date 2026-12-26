import { AudioChannelConstants } from './AudioChannelConstants';

// 822 obf: bootstrap.zw
export interface AudioChannelSettings {
    // 822 obf: bootstrap.zw._iub
    field_1348: number[];
    // 822 obf: bootstrap.zw._iuc
    field_1349: number;
    // 822 obf: bootstrap.zw._iud
    field_1350: number[];
    // 822 obf: bootstrap.zw._iuf
    field_1347: number;

    // 822 obf: bootstrap.zw._iug
    method_1469: () => void;

    // 822 obf: bootstrap.zw._iuh
    method_1470: (arg0: number) => void;
}

// 822 obf: bootstrap.zw.a
// 822 obf: bootstrap.zw
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1469(): void {
            var2[AudioChannelConstants.field_1328] = 0;
            var2[AudioChannelConstants.field_1329] = 100;
            var2[AudioChannelConstants.field_1330] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1348 = var2;
            var1.field_1349 = var3;
            var1.field_1350 = var4;
            var1.field_1347 = var5;
        },

        method_1470(arg0: number): void {
            var1.field_1347 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
