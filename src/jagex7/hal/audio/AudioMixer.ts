import type { WebAudioRenderer } from './WebAudioRenderer';
import { AudioBuss } from './AudioBuss';

// 789 obf: bootstrap.eo
// 789 obf: bootstrap.eo.a
export class AudioMixer {
    // 789 obf: bootstrap.eo._nsx
    readonly method_158: () => boolean;

    // 789 obf: bootstrap.eo._qev
    readonly method_1069;

    // 789 obf: bootstrap.eo._bi
    method_27: (arg0: WebAudioRenderer) => boolean;

    // 789 obf: bootstrap.eo._buh
    method_1086: () => void;

    // 789 obf: bootstrap.eo._ehq
    readonly addBuss: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 789 obf: bootstrap.eo._kfx
    readonly method_1088: (arg0?: unknown) => boolean;

    // 789 obf: bootstrap.eo._ehr
    readonly method_1089: (arg0: unknown) => AudioBuss | undefined;

    // 789 obf: bootstrap.eo.<init>
    constructor() {
        let var1 = false;
        const var2 = new Array<AudioBuss>(0);
        let var3: WebAudioRenderer;
        const method_7503 = (arg0: unknown) => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.getID() === arg0) {
                    return var2[var1];
                }
            }
            return undefined;
        };
        const var4: AudioMixer = this;
        this.method_158 = (): boolean => {
            return var1;
        };
        this.method_1069 = () => {
            return var3;
        };
        this.method_27 = (arg0): boolean => {
            var3 = arg0;
            var1 = true;
            return true;
        };
        this.method_1086 = (): void => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                var2_2.method_1086();
            }
        };
        this.addBuss = (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => {
            if (method_7503(arg0) !== undefined) {
                console.log('Audio Mixer Error: Attempting to add a buss with Id: ' + arg0 + ' but a buss with this Id already exists!');
                return null;
            }
            let var1: AudioBuss | undefined = undefined;
            if (arg1 !== undefined) {
                var1 = method_7503(arg1);
            }
            const var2_2 = new AudioBuss();
            const var3_2 = var3.method_1087(var1);
            (
                var2_2.method_27 as ((
                    arg0: number,
                    arg1: typeof arg2,
                    arg2_2: typeof var3_2,
                    arg3_2: typeof var4,
                    arg4: typeof arg3,
                    arg5: typeof var1
                ) => boolean) &
                    typeof var2_2.method_27
            )(arg0, arg2, var3_2, var4, arg3, var1);
            var2.push(var2_2);
            return var2_2;
        };
        this.method_1088 = (arg0?: unknown): boolean => {
            return false;
        };
        this.method_1089 = method_7503;
    }
}
