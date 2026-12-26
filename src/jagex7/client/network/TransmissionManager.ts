import { ClientState } from '../ClientState';

// 854 obf: bootstrap.bbe.x
// 854 obf: bootstrap.bbe
export class TransmissionManager {
    // 854 obf: bootstrap.bbe.h
    static #field_6265 = 1;

    // 854 obf: bootstrap.bbe.G
    static readonly #field_6266 = 64;

    // 854 obf: bootstrap.bbe.i
    static readonly #field_6267 = TransmissionManager.#field_6266 - 1;

    // 854 obf: bootstrap.bbe.m
    static readonly #field_6268 = new Array<unknown>(TransmissionManager.#field_6266);

    // 854 obf: bootstrap.bbe.E
    static #field_6269 = 0;

    // 854 obf: bootstrap.bbe.a
    static readonly #field_6270 = new Array<unknown>(TransmissionManager.#field_6266);

    // 854 obf: bootstrap.bbe.A
    static #field_6271 = 0;

    // 854 obf: bootstrap.bbe.s
    static readonly #field_6272 = new Array<unknown>(TransmissionManager.#field_6266);

    // 854 obf: bootstrap.bbe.y
    static #field_6273 = 0;

    // 854 obf: bootstrap.bbe.t
    static readonly #field_6274 = new Array<unknown>(TransmissionManager.#field_6266);

    // 854 obf: bootstrap.bbe.v
    static #field_6275 = 0;

    // 854 obf: bootstrap.bbe.o
    static readonly #field_6276 = new Array<unknown>(TransmissionManager.#field_6266);

    // 854 obf: bootstrap.bbe.D
    static #field_6277 = 0;

    // 854 obf: bootstrap.bbe.z
    static readonly #field_6278 = new Array<unknown>(TransmissionManager.#field_6266);

    // 854 obf: bootstrap.bbe.B
    static #field_6279 = 0;

    // 854 obf: bootstrap.bbe.k
    static #field_6280 = 0;

    // 854 obf: bootstrap.bbe.j
    static #field_6281 = 0;

    // 854 obf: bootstrap.bbe.u
    static #field_6282 = 0;

    // 854 obf: bootstrap.bbe.g
    static #field_6283 = 0;

    // 854 obf: bootstrap.bbe.r
    static #field_6284 = 0;

    // 854 obf: bootstrap.bbe.e
    static #field_6285 = 0;

    // 854 obf: bootstrap.bbe.n
    static #field_6286 = 0;

    // 854 obf: bootstrap.bbe.b
    static #field_6287 = 0;

    // 854 obf: bootstrap.bbe.F
    static #field_6288 = 0;

    // 854 obf: bootstrap.bbe.C
    static #field_6289 = 0;

    // 854 obf: bootstrap.bbe.c
    static #field_6290 = 0;

    // 854 obf: bootstrap.bbe.d
    static #method_5025(): void {
        TransmissionManager.#field_6269 = 0;
        TransmissionManager.#field_6271 = 0;
        TransmissionManager.#field_6273 = 0;
        TransmissionManager.#field_6275 = 0;
        TransmissionManager.#field_6277 = 0;
        TransmissionManager.#field_6279 = 0;
        TransmissionManager.#field_6280 = 0;
        TransmissionManager.#field_6281 = 0;
        TransmissionManager.#field_6282 = 0;
        TransmissionManager.#field_6283 = 0;
        TransmissionManager.#field_6284 = 0;
        TransmissionManager.#field_6285 = 0;
        TransmissionManager.#field_6286 = 0;
        TransmissionManager.#field_6287 = 0;
        TransmissionManager.#field_6288 = 0;
        TransmissionManager.#field_6290 = 0;
    }

    private constructor() {}

    // 854 obf: bootstrap.bbe._ner
    static method_3337(): number {
        return TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._net
    static method_3338(): number {
        return TransmissionManager.#field_6266;
    }

    // 854 obf: bootstrap.bbe._nev
    static method_2986(arg0: unknown): void {
        TransmissionManager.#field_6268[TransmissionManager.#field_6269++ & TransmissionManager.#field_6267] = arg0;
    }

    // 854 obf: bootstrap.bbe._gsv
    static method_2595(): number {
        return TransmissionManager.#field_6269;
    }

    // 854 obf: bootstrap.bbe._ney
    static method_3339(arg0: number): unknown {
        return TransmissionManager.#field_6268[arg0 & TransmissionManager.#field_6267];
    }

    // 854 obf: bootstrap.bbe._nfa
    static method_3340(): void {
        TransmissionManager.#field_6269 += TransmissionManager.#field_6266 + 1;
    }

    // 854 obf: bootstrap.bbe._nfb
    static method_3341(arg0: unknown): void {
        TransmissionManager.#field_6270[TransmissionManager.#field_6271++ & TransmissionManager.#field_6267] = arg0;
    }

    // 854 obf: bootstrap.bbe._gtc
    static method_2601(): number {
        return TransmissionManager.#field_6271;
    }

    // 854 obf: bootstrap.bbe._nfd
    static method_3342(arg0: number): unknown {
        return TransmissionManager.#field_6270[arg0 & TransmissionManager.#field_6267];
    }

    // 854 obf: bootstrap.bbe._nff
    static method_3343(arg0: unknown): void {
        TransmissionManager.#field_6272[TransmissionManager.#field_6273++ & TransmissionManager.#field_6267] = arg0;
    }

    // 854 obf: bootstrap.bbe._gte
    static method_2603(): number {
        return TransmissionManager.#field_6273;
    }

    // 854 obf: bootstrap.bbe._nfh
    static method_3344(arg0: number): unknown {
        return TransmissionManager.#field_6272[arg0 & TransmissionManager.#field_6267];
    }

    // 854 obf: bootstrap.bbe._nfi
    static setVarClanTransmitted(arg0: unknown): void {
        TransmissionManager.#field_6274[TransmissionManager.#field_6275++ & TransmissionManager.#field_6267] = arg0;
    }

    // 854 obf: bootstrap.bbe._gtg
    static method_2605(): number {
        return TransmissionManager.#field_6275;
    }

    // 854 obf: bootstrap.bbe._nfk
    static method_3345(arg0: number): unknown {
        return TransmissionManager.#field_6274[arg0 & TransmissionManager.#field_6267];
    }

    // 854 obf: bootstrap.bbe._nfm
    static setInvTransmitted(arg0: unknown): void {
        TransmissionManager.#field_6276[TransmissionManager.#field_6277++ & TransmissionManager.#field_6267] = arg0;
    }

    // 854 obf: bootstrap.bbe._gsy
    static method_2597(): number {
        return TransmissionManager.#field_6277;
    }

    // 854 obf: bootstrap.bbe._nfn
    static method_3346(arg0: number): unknown {
        return TransmissionManager.#field_6276[arg0 & TransmissionManager.#field_6267];
    }

    // 854 obf: bootstrap.bbe._nfp
    static method_3347(arg0: unknown): void {
        TransmissionManager.#field_6278[TransmissionManager.#field_6279++ & TransmissionManager.#field_6267] = arg0;
    }

    // 854 obf: bootstrap.bbe._gta
    static method_2599(): number {
        return TransmissionManager.#field_6279;
    }

    // 854 obf: bootstrap.bbe._nfq
    static method_3348(arg0: number): unknown {
        return TransmissionManager.#field_6278[arg0 & TransmissionManager.#field_6267];
    }

    // 854 obf: bootstrap.bbe._nfr
    static method_3349(): void {
        TransmissionManager.#field_6280 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._nft
    static method_3350(): number {
        return TransmissionManager.#field_6280;
    }

    // 854 obf: bootstrap.bbe._nfv
    static method_3314(): void {
        TransmissionManager.#field_6281 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._nfx
    static method_3351(): number {
        return TransmissionManager.#field_6281;
    }

    // 854 obf: bootstrap.bbe._nfz
    static method_3352(): void {
        TransmissionManager.#field_6282 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._nga
    static method_3353(): number {
        return TransmissionManager.#field_6282;
    }

    // 854 obf: bootstrap.bbe._ngb
    static method_3354(): void {
        TransmissionManager.#field_6283 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngc
    static method_3355(): number {
        return TransmissionManager.#field_6283;
    }

    // 854 obf: bootstrap.bbe._nge
    static method_3356(): void {
        TransmissionManager.#field_6284 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngg
    static method_3357(): number {
        return TransmissionManager.#field_6284;
    }

    // 854 obf: bootstrap.bbe._ngh
    static method_3358(): void {
        TransmissionManager.#field_6285 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngj
    static method_3359(): number {
        return TransmissionManager.#field_6285;
    }

    // 854 obf: bootstrap.bbe._ngk
    static method_3360(): void {
        TransmissionManager.#field_6286 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngm
    static method_3361(): number {
        return TransmissionManager.#field_6286;
    }

    // 854 obf: bootstrap.bbe._ngn
    static method_2852(): void {
        TransmissionManager.#field_6287 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngo
    static method_3362(): number {
        return TransmissionManager.#field_6287;
    }

    // 854 obf: bootstrap.bbe._ngp
    static method_2853(): void {
        TransmissionManager.#field_6288 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngq
    static method_3363(): number {
        return TransmissionManager.#field_6288;
    }

    // 854 obf: bootstrap.bbe._ngs
    static method_3364(): void {
        TransmissionManager.#field_6289 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngu
    static method_3365(): number {
        return TransmissionManager.#field_6289;
    }

    // 854 obf: bootstrap.bbe._ngv
    static method_3366(): void {
        TransmissionManager.#field_6290 = TransmissionManager.#field_6265;
    }

    // 854 obf: bootstrap.bbe._ngx
    static method_3367(): number {
        return TransmissionManager.#field_6290;
    }

    // 854 obf: bootstrap.bbe._cau
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            TransmissionManager.#method_5025();
        } else if (arg1 === ClientState.field_3397) {
            TransmissionManager.#method_5025();
        }
    }

    // 854 obf: bootstrap.bbe._rz
    static method_291(arg0: number): void {
        TransmissionManager.#field_6265 = arg0;
    }
}
