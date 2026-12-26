import { ClientState } from '../ClientState';

// 858 obf: bootstrap.bqj.A
// 858 obf: bootstrap.bqj
export class TransmissionManager {
    // 858 obf: bootstrap.bqj.h
    static #field_4317 = 1;

    // 858 obf: bootstrap.bqj.G
    static readonly #field_4318 = 64;

    // 858 obf: bootstrap.bqj.i
    static readonly #field_4319 = TransmissionManager.#field_4318 - 1;

    // 858 obf: bootstrap.bqj.m
    static readonly #field_4320 = new Array<unknown>(TransmissionManager.#field_4318);

    // 858 obf: bootstrap.bqj.B
    static #field_4321 = 0;

    // 858 obf: bootstrap.bqj.a
    static readonly #field_4322 = new Array<unknown>(TransmissionManager.#field_4318);

    // 858 obf: bootstrap.bqj.u
    static #field_4323 = 0;

    // 858 obf: bootstrap.bqj.s
    static readonly #field_4324 = new Array<unknown>(TransmissionManager.#field_4318);

    // 858 obf: bootstrap.bqj.t
    static #field_4325 = 0;

    // 858 obf: bootstrap.bqj.x
    static readonly #field_4326 = new Array<unknown>(TransmissionManager.#field_4318);

    // 858 obf: bootstrap.bqj.q
    static #field_4327 = 0;

    // 858 obf: bootstrap.bqj.o
    static readonly #field_4328 = new Array<unknown>(TransmissionManager.#field_4318);

    // 858 obf: bootstrap.bqj.z
    static #field_4329 = 0;

    // 858 obf: bootstrap.bqj.C
    static readonly #field_4330 = new Array<unknown>(TransmissionManager.#field_4318);

    // 858 obf: bootstrap.bqj.v
    static #field_4331 = 0;

    // 858 obf: bootstrap.bqj.k
    static #field_4332 = 0;

    // 858 obf: bootstrap.bqj.j
    static #field_4333 = 0;

    // 858 obf: bootstrap.bqj.y
    static #field_4334 = 0;

    // 858 obf: bootstrap.bqj.g
    static #field_4335 = 0;

    // 858 obf: bootstrap.bqj.r
    static #field_4336 = 0;

    // 858 obf: bootstrap.bqj.e
    static #field_4337 = 0;

    // 858 obf: bootstrap.bqj.n
    static #field_4338 = 0;

    // 858 obf: bootstrap.bqj.b
    static #field_4339 = 0;

    // 858 obf: bootstrap.bqj.F
    static #field_4340 = 0;

    // 858 obf: bootstrap.bqj.E
    static #field_4341 = 0;

    // 858 obf: bootstrap.bqj.c
    static #field_4342 = 0;

    // 858 obf: bootstrap.bqj.d
    static #method_3777(): void {
        TransmissionManager.#field_4321 = 0;
        TransmissionManager.#field_4323 = 0;
        TransmissionManager.#field_4325 = 0;
        TransmissionManager.#field_4327 = 0;
        TransmissionManager.#field_4329 = 0;
        TransmissionManager.#field_4331 = 0;
        TransmissionManager.#field_4332 = 0;
        TransmissionManager.#field_4333 = 0;
        TransmissionManager.#field_4334 = 0;
        TransmissionManager.#field_4335 = 0;
        TransmissionManager.#field_4336 = 0;
        TransmissionManager.#field_4337 = 0;
        TransmissionManager.#field_4338 = 0;
        TransmissionManager.#field_4339 = 0;
        TransmissionManager.#field_4340 = 0;
        TransmissionManager.#field_4342 = 0;
    }

    private constructor() {}

    // 858 obf: bootstrap.bqj._neh
    static method_2375(): number {
        return TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nei
    static method_2376(): number {
        return TransmissionManager.#field_4318;
    }

    // 858 obf: bootstrap.bqj._nek
    static method_2377(arg0: unknown): void {
        TransmissionManager.#field_4320[TransmissionManager.#field_4321++ & TransmissionManager.#field_4319] = arg0;
    }

    // 858 obf: bootstrap.bqj._grn
    static method_1473(): number {
        return TransmissionManager.#field_4321;
    }

    // 858 obf: bootstrap.bqj._nem
    static method_2378(arg0: number): unknown {
        return TransmissionManager.#field_4320[arg0 & TransmissionManager.#field_4319];
    }

    // 858 obf: bootstrap.bqj._neo
    static method_2379(): void {
        TransmissionManager.#field_4321 += TransmissionManager.#field_4318 + 1;
    }

    // 858 obf: bootstrap.bqj._nep
    static method_2380(arg0: unknown): void {
        TransmissionManager.#field_4322[TransmissionManager.#field_4323++ & TransmissionManager.#field_4319] = arg0;
    }

    // 858 obf: bootstrap.bqj._grv
    static method_1479(): number {
        return TransmissionManager.#field_4323;
    }

    // 858 obf: bootstrap.bqj._neq
    static method_2381(arg0: number): unknown {
        return TransmissionManager.#field_4322[arg0 & TransmissionManager.#field_4319];
    }

    // 858 obf: bootstrap.bqj._nes
    static method_2382(arg0: unknown): void {
        TransmissionManager.#field_4324[TransmissionManager.#field_4325++ & TransmissionManager.#field_4319] = arg0;
    }

    // 858 obf: bootstrap.bqj._grx
    static method_1481(): number {
        return TransmissionManager.#field_4325;
    }

    // 858 obf: bootstrap.bqj._neu
    static method_2383(arg0: number): unknown {
        return TransmissionManager.#field_4324[arg0 & TransmissionManager.#field_4319];
    }

    // 858 obf: bootstrap.bqj._ney
    static setVarClanTransmitted(arg0: unknown): void {
        TransmissionManager.#field_4326[TransmissionManager.#field_4327++ & TransmissionManager.#field_4319] = arg0;
    }

    // 858 obf: bootstrap.bqj._gsb
    static method_1483(): number {
        return TransmissionManager.#field_4327;
    }

    // 858 obf: bootstrap.bqj._nez
    static method_2384(arg0: number): unknown {
        return TransmissionManager.#field_4326[arg0 & TransmissionManager.#field_4319];
    }

    // 858 obf: bootstrap.bqj._nfa
    static setInvTransmitted(arg0: unknown): void {
        TransmissionManager.#field_4328[TransmissionManager.#field_4329++ & TransmissionManager.#field_4319] = arg0;
    }

    // 858 obf: bootstrap.bqj._grp
    static method_1475(): number {
        return TransmissionManager.#field_4329;
    }

    // 858 obf: bootstrap.bqj._nfc
    static method_2385(arg0: number): unknown {
        return TransmissionManager.#field_4328[arg0 & TransmissionManager.#field_4319];
    }

    // 858 obf: bootstrap.bqj._nfd
    static method_2386(arg0: unknown): void {
        TransmissionManager.#field_4330[TransmissionManager.#field_4331++ & TransmissionManager.#field_4319] = arg0;
    }

    // 858 obf: bootstrap.bqj._grr
    static method_1477(): number {
        return TransmissionManager.#field_4331;
    }

    // 858 obf: bootstrap.bqj._nfe
    static method_2387(arg0: number): unknown {
        return TransmissionManager.#field_4330[arg0 & TransmissionManager.#field_4319];
    }

    // 858 obf: bootstrap.bqj._nff
    static method_1640(): void {
        TransmissionManager.#field_4332 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfg
    static method_2388(): number {
        return TransmissionManager.#field_4332;
    }

    // 858 obf: bootstrap.bqj._nfh
    static method_1678(): void {
        TransmissionManager.#field_4333 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfi
    static method_2389(): number {
        return TransmissionManager.#field_4333;
    }

    // 858 obf: bootstrap.bqj._nfj
    static method_2390(): void {
        TransmissionManager.#field_4334 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfk
    static method_2391(): number {
        return TransmissionManager.#field_4334;
    }

    // 858 obf: bootstrap.bqj._nfl
    static method_2392(): void {
        TransmissionManager.#field_4335 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfn
    static method_2393(): number {
        return TransmissionManager.#field_4335;
    }

    // 858 obf: bootstrap.bqj._nfp
    static method_2394(): void {
        TransmissionManager.#field_4336 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfq
    static method_2395(): number {
        return TransmissionManager.#field_4336;
    }

    // 858 obf: bootstrap.bqj._nfr
    static method_2396(): void {
        TransmissionManager.#field_4337 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfs
    static method_2397(): number {
        return TransmissionManager.#field_4337;
    }

    // 858 obf: bootstrap.bqj._nfu
    static method_2398(): void {
        TransmissionManager.#field_4338 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfw
    static method_2399(): number {
        return TransmissionManager.#field_4338;
    }

    // 858 obf: bootstrap.bqj._nfx
    static method_2097(): void {
        TransmissionManager.#field_4339 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nfy
    static method_2400(): number {
        return TransmissionManager.#field_4339;
    }

    // 858 obf: bootstrap.bqj._nfz
    static method_2098(): void {
        TransmissionManager.#field_4340 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._nga
    static method_2401(): number {
        return TransmissionManager.#field_4340;
    }

    // 858 obf: bootstrap.bqj._ngc
    static method_2402(): void {
        TransmissionManager.#field_4341 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._ngd
    static method_2403(): number {
        return TransmissionManager.#field_4341;
    }

    // 858 obf: bootstrap.bqj._ngf
    static method_2336(): void {
        TransmissionManager.#field_4342 = TransmissionManager.#field_4317;
    }

    // 858 obf: bootstrap.bqj._ngg
    static method_2404(): number {
        return TransmissionManager.#field_4342;
    }

    // 858 obf: bootstrap.bqj._cbq
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            TransmissionManager.#method_3777();
        } else if (arg1 === ClientState.LOBBY) {
            TransmissionManager.#method_3777();
        }
    }

    // 858 obf: bootstrap.bqj._rv
    static mainLogic(arg0: number): void {
        TransmissionManager.#field_4317 = arg0;
    }
}
