import type { WebAudioRenderer } from './WebAudioRenderer';
import { AudioBuss } from './AudioBuss';

// 858 obf: bootstrap.gg
// 858 obf: bootstrap.gg.a
export class AudioMixer {
    // 858 obf: bootstrap.gg._ofv
    readonly hasResourceAllocator: () => boolean;

    // 858 obf: bootstrap.gg._qwc
    readonly method_711;

    // 858 obf: bootstrap.gg._bf
    method_7: (arg0: WebAudioRenderer) => boolean;

    // 858 obf: bootstrap.gg._bvf
    updateData: () => void;

    // 858 obf: bootstrap.gg._ehp
    readonly addBuss: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 858 obf: bootstrap.gg._kod
    readonly method_728: (arg0?: unknown) => boolean;

    // 858 obf: bootstrap.gg._ehq
    readonly method_729: (arg0: unknown) => AudioBuss | undefined;

    // 858 obf: bootstrap.gg.<init>
    constructor() {
        let var1 = false;
        const var2 = new Array<AudioBuss>(0);
        let var3: WebAudioRenderer;
        const method_6362 = (arg0: unknown) => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.getID() === arg0) {
                    return var2[var1];
                }
            }
            return undefined;
        };
        const var4: AudioMixer = this;
        this.hasResourceAllocator = (): boolean => {
            return var1;
        };
        this.method_711 = () => {
            return var3;
        };
        this.method_7 = (arg0): boolean => {
            var3 = arg0;
            var1 = true;
            return true;
        };
        this.updateData = (): void => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                var2_2.updateData();
            }
        };
        this.addBuss = (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => {
            if (method_6362(arg0) !== undefined) {
                console.log('Audio Mixer Error: Attempting to add a buss with Id: ' + arg0 + ' but a buss with this Id already exists!');
                return null;
            }
            let var1: AudioBuss | undefined = undefined;
            if (arg1 !== undefined) {
                var1 = method_6362(arg1);
            }
            const var2_2 = new AudioBuss();
            const var3_2 = var3.method_727(var1);
            (
                var2_2.method_7 as ((
                    arg0: number,
                    arg1: typeof arg2,
                    arg2_2: typeof var3_2,
                    arg3_2: typeof var4,
                    arg4: typeof arg3,
                    arg5: typeof var1
                ) => boolean) &
                    typeof var2_2.method_7
            )(arg0, arg2, var3_2, var4, arg3, var1);
            var2.push(var2_2);
            return var2_2;
        };
        this.method_728 = (arg0?: unknown): boolean => {
            return false;
        };
        this.method_729 = method_6362;
    }
}
