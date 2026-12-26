import { AudioChannelConstants } from './AudioChannelConstants';

// 858 obf: bootstrap.bou
export interface AudioChannelSettings {
    // 858 obf: bootstrap.bou._ixo
    field_635: number[];
    // 858 obf: bootstrap.bou._ixq
    field_636: number;
    // 858 obf: bootstrap.bou._ixs
    field_637: number[];
    // 858 obf: bootstrap.bou._ixu
    field_638: number;

    // 858 obf: bootstrap.bou._ixv
    method_658: () => void;

    // 858 obf: bootstrap.bou._ixx
    method_659: (arg0: number) => void;
}

// 858 obf: bootstrap.bou.a
// 858 obf: bootstrap.bou
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_658(): void {
            var2[AudioChannelConstants.field_633] = 0;
            var2[AudioChannelConstants.SAMPLE] = 100;
            var2[AudioChannelConstants.field_634] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_635 = var2;
            var1.field_636 = var3;
            var1.field_637 = var4;
            var1.field_638 = var5;
        },

        method_659(arg0: number): void {
            var1.field_638 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
