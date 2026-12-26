import { AudioChannelConstants } from './AudioChannelConstants';

// 780 obf: bootstrap.bbx
export interface AudioChannelSettings {
    // 780 obf: bootstrap.bbx._inj
    field_1202: number[];
    // 780 obf: bootstrap.bbx._ink
    field_1203: number;
    // 780 obf: bootstrap.bbx._inl
    field_1204: number[];
    // 780 obf: bootstrap.bbx._inn
    field_1201: number;

    // 780 obf: bootstrap.bbx._inp
    method_1360: () => void;

    // 780 obf: bootstrap.bbx._inq
    method_1361: (arg0: number) => void;
}

// 780 obf: bootstrap.bbx.a
// 780 obf: bootstrap.bbx
export const AudioChannelSettings = () => {
    const var2 = new Array<number>();
    let var3 = 0;
    const var4 = new Array<number>();
    let var5 = 0;

    const var1 = {
        method_1360(): void {
            var2[AudioChannelConstants.field_1189] = 0;
            var2[AudioChannelConstants.field_1190] = 100;
            var2[AudioChannelConstants.field_1191] = 0;
            var3 = 0;
            var4[0] = 0;
            var5 = 5;
            var1.field_1202 = var2;
            var1.field_1203 = var3;
            var1.field_1204 = var4;
            var1.field_1201 = var5;
        },

        method_1361(arg0: number): void {
            var1.field_1201 = arg0;
        }
    } as AudioChannelSettings;

    return var1;
};
