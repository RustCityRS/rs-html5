import { AudioChannelConstants } from './AudioChannelConstants';

// 855 obf: bootstrap.tw
export interface AudioChannelSettings {
    // 855 obf: bootstrap.tw._ixr
    field_1666: number[];
    // 855 obf: bootstrap.tw._ixs
    field_1667: number;
    // 855 obf: bootstrap.tw._ixt
    field_1668: number[];
    // 855 obf: bootstrap.tw._ixu
    field_1665: number;

    // 855 obf: bootstrap.tw._ixv
    method_1655: () => void;

    // 855 obf: bootstrap.tw._ixx
    method_1656: (arg0: number) => void;
}

// 855 obf: bootstrap.tw.a
// 855 obf: bootstrap.tw
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1655(): void {
            var2[AudioChannelConstants.field_1645] = 0;
            var2[AudioChannelConstants.field_1646] = 100;
            var2[AudioChannelConstants.field_1647] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1666 = var2;
            var1.field_1667 = var3;
            var1.field_1668 = var4;
            var1.field_1665 = var5;
        },

        method_1656(arg0: number): void {
            var1.field_1665 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
