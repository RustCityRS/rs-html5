import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_40 } from '../../unidentified/class_40';
import { class_85 } from '../../unidentified/class_85';

// 780 obf: bootstrap.buf.i
// 780 obf: bootstrap.buf
export class ParticleRawLoader {
    // Candidate method: _oy = service
    // 780 obf: bootstrap.buf.j
    static #field_4704: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._sri
        method_541: (arg0: unknown, arg1: unknown) => unknown;

        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown) => { method_492: (arg0: unknown) => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: bootstrap.buf.d
    static #field_4705: unknown;

    // 780 obf: bootstrap.buf.b
    static #field_4706: number;

    // 780 obf: bootstrap.buf.k
    static #field_4707: number;

    // 780 obf: bootstrap.buf.h
    static #field_4708 = 0;

    // 780 obf: bootstrap.buf.g
    static #field_4709 = 0;

    // 780 obf: bootstrap.buf.e
    static #field_4710: class_85[] | null = null;

    // 780 obf: bootstrap.buf.f
    static #field_4711 = 0;

    // 780 obf: bootstrap.buf.c
    static #field_4712 = 0;

    // 780 obf: bootstrap.buf.a
    static #field_4713: class_40[] | null = null;

    private constructor() {}

    // 780 obf: bootstrap.buf._inr
    static method_832(): number {
        return ParticleRawLoader.#field_4708;
    }

    // 780 obf: bootstrap.buf._ins
    static method_833(): number {
        return ParticleRawLoader.#field_4709;
    }

    // 780 obf: bootstrap.buf._inu
    static method_834(): class_85[] | null {
        return ParticleRawLoader.#field_4710;
    }

    // 780 obf: bootstrap.buf._inw
    static method_835(): number {
        return ParticleRawLoader.#field_4712;
    }

    // 780 obf: bootstrap.buf._inx
    static method_836(): class_40[] | null {
        return ParticleRawLoader.#field_4713;
    }

    // 780 obf: bootstrap.buf._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._srb
            method_536: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._sri
            method_541: (arg0: unknown, arg1: unknown) => unknown;

            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown) => { method_492: (arg0: unknown) => number };

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4704 = arg0;
        ParticleRawLoader.#field_4705 = arg1;
        ParticleRawLoader.#field_4706 = arg2;
        ParticleRawLoader.#field_4707 = arg3;
    }

    // 780 obf: bootstrap.buf._iq
    static method_607(): void {
        ParticleRawLoader.#field_4708 = 0;
        ParticleRawLoader.#field_4709 = 0;
        ParticleRawLoader.#field_4710 = null;
        ParticleRawLoader.#field_4711 = 0;
        ParticleRawLoader.#field_4712 = 0;
        ParticleRawLoader.#field_4713 = null;
    }

    // 780 obf: bootstrap.buf._inz
    static method_837(arg0: number): class_85 {
        return ParticleRawLoader.#field_4710![arg0];
    }

    // 780 obf: bootstrap.buf._oy
    static method_452(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4704.method_536(ParticleRawLoader.#field_4705)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4710 === null) {
            const var3: unknown = ParticleRawLoader.#field_4704.method_541(ParticleRawLoader.#field_4705, ParticleRawLoader.#field_4706);
            if (var3) {
                ParticleRawLoader.#field_4709 = ParticleRawLoader.#field_4704
                    .method_537(ParticleRawLoader.#field_4705)
                    .method_492(ParticleRawLoader.#field_4706);
                ParticleRawLoader.#field_4710 = new Array<class_85>(ParticleRawLoader.#field_4709 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4709; var4++) {
                    var1 = ParticleRawLoader.#field_4704.getFile(
                        ParticleRawLoader.#field_4705,
                        ParticleRawLoader.#field_4706,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4710[var4] = new (class_85 as (new (arg0: typeof var1) => class_85) & typeof class_85)(
                            var1
                        );
                        ParticleRawLoader.#field_4708++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4713 === null) {
            const var5: unknown = ParticleRawLoader.#field_4704.method_541(ParticleRawLoader.#field_4705, ParticleRawLoader.#field_4707);
            if (var5) {
                ParticleRawLoader.#field_4712 = ParticleRawLoader.#field_4704
                    .method_537(ParticleRawLoader.#field_4705)
                    .method_492(ParticleRawLoader.#field_4707);
                ParticleRawLoader.#field_4713 = new Array<class_40>(ParticleRawLoader.#field_4712 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4712; var6++) {
                    var1 = ParticleRawLoader.#field_4704.getFile(
                        ParticleRawLoader.#field_4705,
                        ParticleRawLoader.#field_4707,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4713[var6] = new (class_40 as (new (arg0: typeof var1) => class_40) & typeof class_40)(
                            var1
                        );
                        ParticleRawLoader.#field_4711++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}
