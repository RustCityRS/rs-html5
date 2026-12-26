import { AudioChannelConstants } from './AudioChannelConstants';

// 831 obf: bootstrap.ex
export interface AudioChannelSettings {
    // 831 obf: bootstrap.ex._izt
    field_1751: number[];
    // 831 obf: bootstrap.ex._izu
    field_1752: number;
    // 831 obf: bootstrap.ex._izv
    field_1753: number[];
    // 831 obf: bootstrap.ex._izw
    field_1750: number;

    // 831 obf: bootstrap.ex._izy
    method_1449: () => void;

    // 831 obf: bootstrap.ex._jaa
    method_1450: (arg0: number) => void;
}

// 831 obf: bootstrap.ex.a
// 831 obf: bootstrap.ex
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1449(): void {
            var2[AudioChannelConstants.field_1704] = 0;
            var2[AudioChannelConstants.field_1705] = 100;
            var2[AudioChannelConstants.field_1706] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1751 = var2;
            var1.field_1752 = var3;
            var1.field_1753 = var4;
            var1.field_1750 = var5;
        },

        method_1450(arg0: number): void {
            var1.field_1750 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
