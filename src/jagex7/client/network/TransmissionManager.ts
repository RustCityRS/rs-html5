import { ClientState } from '../ClientState';

// 855 obf: bootstrap.uo.y
// 855 obf: bootstrap.uo
export class TransmissionManager {
    // 855 obf: bootstrap.uo.h
    static #field_6023 = 1;

    // 855 obf: bootstrap.uo.G
    static readonly #field_6024 = 64;

    // 855 obf: bootstrap.uo.i
    static readonly #field_6025 = TransmissionManager.#field_6024 - 1;

    // 855 obf: bootstrap.uo.m
    static readonly #field_6026 = new Array<unknown>(TransmissionManager.#field_6024);

    // 855 obf: bootstrap.uo.D
    static #field_6027 = 0;

    // 855 obf: bootstrap.uo.a
    static readonly #field_6028 = new Array<unknown>(TransmissionManager.#field_6024);

    // 855 obf: bootstrap.uo.u
    static #field_6029 = 0;

    // 855 obf: bootstrap.uo.s
    static readonly #field_6030 = new Array<unknown>(TransmissionManager.#field_6024);

    // 855 obf: bootstrap.uo.t
    static #field_6031 = 0;

    // 855 obf: bootstrap.uo.v
    static readonly #field_6032 = new Array<unknown>(TransmissionManager.#field_6024);

    // 855 obf: bootstrap.uo.q
    static #field_6033 = 0;

    // 855 obf: bootstrap.uo.o
    static readonly #field_6034 = new Array<unknown>(TransmissionManager.#field_6024);

    // 855 obf: bootstrap.uo.C
    static #field_6035 = 0;

    // 855 obf: bootstrap.uo.B
    static readonly #field_6036 = new Array<unknown>(TransmissionManager.#field_6024);

    // 855 obf: bootstrap.uo.z
    static #field_6037 = 0;

    // 855 obf: bootstrap.uo.k
    static #field_6038 = 0;

    // 855 obf: bootstrap.uo.j
    static #field_6039 = 0;

    // 855 obf: bootstrap.uo.x
    static #field_6040 = 0;

    // 855 obf: bootstrap.uo.g
    static #field_6041 = 0;

    // 855 obf: bootstrap.uo.r
    static #field_6042 = 0;

    // 855 obf: bootstrap.uo.e
    static #field_6043 = 0;

    // 855 obf: bootstrap.uo.n
    static #field_6044 = 0;

    // 855 obf: bootstrap.uo.b
    static #field_6045 = 0;

    // 855 obf: bootstrap.uo.F
    static #field_6046 = 0;

    // 855 obf: bootstrap.uo.E
    static #field_6047 = 0;

    // 855 obf: bootstrap.uo.c
    static #field_6048 = 0;

    // 855 obf: bootstrap.uo.d
    static #method_4841(): void {
        TransmissionManager.#field_6027 = 0;
        TransmissionManager.#field_6029 = 0;
        TransmissionManager.#field_6031 = 0;
        TransmissionManager.#field_6033 = 0;
        TransmissionManager.#field_6035 = 0;
        TransmissionManager.#field_6037 = 0;
        TransmissionManager.#field_6038 = 0;
        TransmissionManager.#field_6039 = 0;
        TransmissionManager.#field_6040 = 0;
        TransmissionManager.#field_6041 = 0;
        TransmissionManager.#field_6042 = 0;
        TransmissionManager.#field_6043 = 0;
        TransmissionManager.#field_6044 = 0;
        TransmissionManager.#field_6045 = 0;
        TransmissionManager.#field_6046 = 0;
        TransmissionManager.#field_6048 = 0;
    }

    private constructor() {}

    // 855 obf: bootstrap.uo._net
    static method_3268(): number {
        return TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._nev
    static method_3269(): number {
        return TransmissionManager.#field_6024;
    }

    // 855 obf: bootstrap.uo._ney
    static method_3270(arg0: unknown): void {
        TransmissionManager.#field_6026[TransmissionManager.#field_6027++ & TransmissionManager.#field_6025] = arg0;
    }

    // 855 obf: bootstrap.uo._gst
    static method_2086(): number {
        return TransmissionManager.#field_6027;
    }

    // 855 obf: bootstrap.uo._nez
    static method_3271(arg0: number): unknown {
        return TransmissionManager.#field_6026[arg0 & TransmissionManager.#field_6025];
    }

    // 855 obf: bootstrap.uo._nfa
    static method_3272(): void {
        TransmissionManager.#field_6027 += TransmissionManager.#field_6024 + 1;
    }

    // 855 obf: bootstrap.uo._nfc
    static method_3273(arg0: unknown): void {
        TransmissionManager.#field_6028[TransmissionManager.#field_6029++ & TransmissionManager.#field_6025] = arg0;
    }

    // 855 obf: bootstrap.uo._gtd
    static method_2092(): number {
        return TransmissionManager.#field_6029;
    }

    // 855 obf: bootstrap.uo._nfd
    static method_3274(arg0: number): unknown {
        return TransmissionManager.#field_6028[arg0 & TransmissionManager.#field_6025];
    }

    // 855 obf: bootstrap.uo._nff
    static method_3275(arg0: unknown): void {
        TransmissionManager.#field_6030[TransmissionManager.#field_6031++ & TransmissionManager.#field_6025] = arg0;
    }

    // 855 obf: bootstrap.uo._gtg
    static method_2094(): number {
        return TransmissionManager.#field_6031;
    }

    // 855 obf: bootstrap.uo._nfh
    static method_3276(arg0: number): unknown {
        return TransmissionManager.#field_6030[arg0 & TransmissionManager.#field_6025];
    }

    // 855 obf: bootstrap.uo._nfi
    static setVarClanTransmitted(arg0: unknown): void {
        TransmissionManager.#field_6032[TransmissionManager.#field_6033++ & TransmissionManager.#field_6025] = arg0;
    }

    // 855 obf: bootstrap.uo._gtj
    static method_2096(): number {
        return TransmissionManager.#field_6033;
    }

    // 855 obf: bootstrap.uo._nfj
    static method_3277(arg0: number): unknown {
        return TransmissionManager.#field_6032[arg0 & TransmissionManager.#field_6025];
    }

    // 855 obf: bootstrap.uo._nfl
    static setInvTransmitted(arg0: unknown): void {
        TransmissionManager.#field_6034[TransmissionManager.#field_6035++ & TransmissionManager.#field_6025] = arg0;
    }

    // 855 obf: bootstrap.uo._gsx
    static method_2088(): number {
        return TransmissionManager.#field_6035;
    }

    // 855 obf: bootstrap.uo._nfn
    static method_3278(arg0: number): unknown {
        return TransmissionManager.#field_6034[arg0 & TransmissionManager.#field_6025];
    }

    // 855 obf: bootstrap.uo._nfp
    static method_3279(arg0: unknown): void {
        TransmissionManager.#field_6036[TransmissionManager.#field_6037++ & TransmissionManager.#field_6025] = arg0;
    }

    // 855 obf: bootstrap.uo._gta
    static method_2090(): number {
        return TransmissionManager.#field_6037;
    }

    // 855 obf: bootstrap.uo._nfr
    static method_3280(arg0: number): unknown {
        return TransmissionManager.#field_6036[arg0 & TransmissionManager.#field_6025];
    }

    // 855 obf: bootstrap.uo._nfs
    static method_2429(): void {
        TransmissionManager.#field_6038 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._nft
    static method_3281(): number {
        return TransmissionManager.#field_6038;
    }

    // 855 obf: bootstrap.uo._nfv
    static method_2474(): void {
        TransmissionManager.#field_6039 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._nfx
    static method_3282(): number {
        return TransmissionManager.#field_6039;
    }

    // 855 obf: bootstrap.uo._nfz
    static method_3283(): void {
        TransmissionManager.#field_6040 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._nga
    static method_3284(): number {
        return TransmissionManager.#field_6040;
    }

    // 855 obf: bootstrap.uo._ngb
    static method_3285(): void {
        TransmissionManager.#field_6041 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngd
    static method_3286(): number {
        return TransmissionManager.#field_6041;
    }

    // 855 obf: bootstrap.uo._nge
    static method_3287(): void {
        TransmissionManager.#field_6042 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngg
    static method_3288(): number {
        return TransmissionManager.#field_6042;
    }

    // 855 obf: bootstrap.uo._ngh
    static method_3289(): void {
        TransmissionManager.#field_6043 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngj
    static method_3290(): number {
        return TransmissionManager.#field_6043;
    }

    // 855 obf: bootstrap.uo._ngk
    static method_3291(): void {
        TransmissionManager.#field_6044 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngm
    static method_3292(): number {
        return TransmissionManager.#field_6044;
    }

    // 855 obf: bootstrap.uo._ngn
    static method_3293(): void {
        TransmissionManager.#field_6045 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngp
    static method_3294(): number {
        return TransmissionManager.#field_6045;
    }

    // 855 obf: bootstrap.uo._ngq
    static method_3295(): void {
        TransmissionManager.#field_6046 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngr
    static method_3296(): number {
        return TransmissionManager.#field_6046;
    }

    // 855 obf: bootstrap.uo._ngs
    static method_3297(): void {
        TransmissionManager.#field_6047 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngu
    static method_3298(): number {
        return TransmissionManager.#field_6047;
    }

    // 855 obf: bootstrap.uo._ngw
    static method_2382(): void {
        TransmissionManager.#field_6048 = TransmissionManager.#field_6023;
    }

    // 855 obf: bootstrap.uo._ngx
    static method_3299(): number {
        return TransmissionManager.#field_6048;
    }

    // 855 obf: bootstrap.uo._cag
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            TransmissionManager.#method_4841();
        } else if (arg1 === ClientState.field_785) {
            TransmissionManager.#method_4841();
        }
    }

    // 855 obf: bootstrap.uo._rw
    static method_124(arg0: number): void {
        TransmissionManager.#field_6023 = arg0;
    }
}
