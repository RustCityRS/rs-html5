import type { WebAudioRenderer } from './WebAudioRenderer';
import { AudioBuss } from './AudioBuss';

// 831 obf: bootstrap.vg
// 831 obf: bootstrap.vg.a
export class AudioMixer {
    // 831 obf: bootstrap.vg._ogr
    readonly method_174: () => boolean;

    // 831 obf: bootstrap.vg._qwa
    readonly method_1160;

    // 831 obf: bootstrap.vg._bg
    method_21: (arg0: WebAudioRenderer) => boolean;

    // 831 obf: bootstrap.vg._bvb
    method_1177: () => void;

    // 831 obf: bootstrap.vg._ekm
    readonly addBuss: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 831 obf: bootstrap.vg._kqb
    readonly method_1179: (arg0?: unknown) => boolean;

    // 831 obf: bootstrap.vg._ekn
    readonly method_1180: (arg0: unknown) => AudioBuss | undefined;

    // 831 obf: bootstrap.vg.<init>
    constructor() {
        let var1 = false;
        const var2 = new Array<AudioBuss>(0);
        let var3: WebAudioRenderer;
        const method_7667 = (arg0: unknown) => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.getID() === arg0) {
                    return var2[var1];
                }
            }
            return undefined;
        };
        const var4: AudioMixer = this;
        this.method_174 = (): boolean => {
            return var1;
        };
        this.method_1160 = () => {
            return var3;
        };
        this.method_21 = (arg0): boolean => {
            var3 = arg0;
            var1 = true;
            return true;
        };
        this.method_1177 = (): void => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                var2_2.method_1177();
            }
        };
        this.addBuss = (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => {
            if (method_7667(arg0) !== undefined) {
                console.log('Audio Mixer Error: Attempting to add a buss with Id: ' + arg0 + ' but a buss with this Id already exists!');
                return null;
            }
            let var1: AudioBuss | undefined = undefined;
            if (arg1 !== undefined) {
                var1 = method_7667(arg1);
            }
            const var2_2 = new AudioBuss();
            const var3_2 = var3.method_1178(var1);
            (
                var2_2.method_21 as ((
                    arg0: number,
                    arg1: typeof arg2,
                    arg2_2: typeof var3_2,
                    arg3_2: typeof var4,
                    arg4: typeof arg3,
                    arg5: typeof var1
                ) => boolean) &
                    typeof var2_2.method_21
            )(arg0, arg2, var3_2, var4, arg3, var1);
            var2.push(var2_2);
            return var2_2;
        };
        this.method_1179 = (arg0?: unknown): boolean => {
            return false;
        };
        this.method_1180 = method_7667;
    }
}
