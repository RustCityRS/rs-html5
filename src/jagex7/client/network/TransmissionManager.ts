import { ClientState } from '../ClientState';

// 831 obf: bootstrap.bcc.B
// 831 obf: bootstrap.bcc
export class TransmissionManager {
    // 831 obf: bootstrap.bcc.h
    static #field_6665 = 1;

    // 831 obf: bootstrap.bcc.G
    static readonly #field_6666 = 64;

    // 831 obf: bootstrap.bcc.i
    static readonly #field_6667 = TransmissionManager.#field_6666 - 1;

    // 831 obf: bootstrap.bcc.m
    static readonly #field_6668 = new Array<unknown>(TransmissionManager.#field_6666);

    // 831 obf: bootstrap.bcc.v
    static #field_6669 = 0;

    // 831 obf: bootstrap.bcc.a
    static readonly #field_6670 = new Array<unknown>(TransmissionManager.#field_6666);

    // 831 obf: bootstrap.bcc.s
    static #field_6671 = 0;

    // 831 obf: bootstrap.bcc.y
    static readonly #field_6672 = new Array<unknown>(TransmissionManager.#field_6666);

    // 831 obf: bootstrap.bcc.r
    static #field_6673 = 0;

    // 831 obf: bootstrap.bcc.z
    static readonly #field_6674 = new Array<unknown>(TransmissionManager.#field_6666);

    // 831 obf: bootstrap.bcc.q
    static #field_6675 = 0;

    // 831 obf: bootstrap.bcc.o
    static readonly #field_6676 = new Array<unknown>(TransmissionManager.#field_6666);

    // 831 obf: bootstrap.bcc.u
    static #field_6677 = 0;

    // 831 obf: bootstrap.bcc.C
    static readonly #field_6678 = new Array<unknown>(TransmissionManager.#field_6666);

    // 831 obf: bootstrap.bcc.t
    static #field_6679 = 0;

    // 831 obf: bootstrap.bcc.k
    static #field_6680 = 0;

    // 831 obf: bootstrap.bcc.j
    static #field_6681 = 0;

    // 831 obf: bootstrap.bcc.A
    static #field_6682 = 0;

    // 831 obf: bootstrap.bcc.g
    static #field_6683 = 0;

    // 831 obf: bootstrap.bcc.x
    static #field_6684 = 0;

    // 831 obf: bootstrap.bcc.e
    static #field_6685 = 0;

    // 831 obf: bootstrap.bcc.n
    static #field_6686 = 0;

    // 831 obf: bootstrap.bcc.b
    static #field_6687 = 0;

    // 831 obf: bootstrap.bcc.F
    static #field_6688 = 0;

    // 831 obf: bootstrap.bcc.E
    static #field_6689 = 0;

    // 831 obf: bootstrap.bcc.c
    static #field_6690 = 0;

    // 831 obf: bootstrap.bcc.d
    static #method_5069(): void {
        TransmissionManager.#field_6669 = 0;
        TransmissionManager.#field_6671 = 0;
        TransmissionManager.#field_6673 = 0;
        TransmissionManager.#field_6675 = 0;
        TransmissionManager.#field_6677 = 0;
        TransmissionManager.#field_6679 = 0;
        TransmissionManager.#field_6680 = 0;
        TransmissionManager.#field_6681 = 0;
        TransmissionManager.#field_6682 = 0;
        TransmissionManager.#field_6683 = 0;
        TransmissionManager.#field_6684 = 0;
        TransmissionManager.#field_6685 = 0;
        TransmissionManager.#field_6686 = 0;
        TransmissionManager.#field_6687 = 0;
        TransmissionManager.#field_6688 = 0;
        TransmissionManager.#field_6690 = 0;
    }

    private constructor() {}

    // 831 obf: bootstrap.bcc._nfx
    static method_3817(): number {
        return TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nfy
    static method_3818(): number {
        return TransmissionManager.#field_6666;
    }

    // 831 obf: bootstrap.bcc._nfz
    static method_3819(arg0: unknown): void {
        TransmissionManager.#field_6668[TransmissionManager.#field_6669++ & TransmissionManager.#field_6667] = arg0;
    }

    // 831 obf: bootstrap.bcc._guq
    static method_2217(): number {
        return TransmissionManager.#field_6669;
    }

    // 831 obf: bootstrap.bcc._ngb
    static method_3820(arg0: number): unknown {
        return TransmissionManager.#field_6668[arg0 & TransmissionManager.#field_6667];
    }

    // 831 obf: bootstrap.bcc._ngc
    static method_3602(): void {
        TransmissionManager.#field_6669 += TransmissionManager.#field_6666 + 1;
    }

    // 831 obf: bootstrap.bcc._ngd
    static method_3821(arg0: unknown): void {
        TransmissionManager.#field_6670[TransmissionManager.#field_6671++ & TransmissionManager.#field_6667] = arg0;
    }

    // 831 obf: bootstrap.bcc._gvb
    static method_2223(): number {
        return TransmissionManager.#field_6671;
    }

    // 831 obf: bootstrap.bcc._ngf
    static method_3822(arg0: number): unknown {
        return TransmissionManager.#field_6670[arg0 & TransmissionManager.#field_6667];
    }

    // 831 obf: bootstrap.bcc._ngg
    static method_3823(arg0: unknown): void {
        TransmissionManager.#field_6672[TransmissionManager.#field_6673++ & TransmissionManager.#field_6667] = arg0;
    }

    // 831 obf: bootstrap.bcc._gve
    static method_2225(): number {
        return TransmissionManager.#field_6673;
    }

    // 831 obf: bootstrap.bcc._ngi
    static method_3824(arg0: number): unknown {
        return TransmissionManager.#field_6672[arg0 & TransmissionManager.#field_6667];
    }

    // 831 obf: bootstrap.bcc._ngj
    static setVarClanTransmitted(arg0: unknown): void {
        TransmissionManager.#field_6674[TransmissionManager.#field_6675++ & TransmissionManager.#field_6667] = arg0;
    }

    // 831 obf: bootstrap.bcc._gvg
    static method_2227(): number {
        return TransmissionManager.#field_6675;
    }

    // 831 obf: bootstrap.bcc._ngl
    static method_3825(arg0: number): unknown {
        return TransmissionManager.#field_6674[arg0 & TransmissionManager.#field_6667];
    }

    // 831 obf: bootstrap.bcc._ngn
    static setInvTransmitted(arg0: unknown): void {
        TransmissionManager.#field_6676[TransmissionManager.#field_6677++ & TransmissionManager.#field_6667] = arg0;
    }

    // 831 obf: bootstrap.bcc._guu
    static method_2219(): number {
        return TransmissionManager.#field_6677;
    }

    // 831 obf: bootstrap.bcc._ngo
    static method_3826(arg0: number): unknown {
        return TransmissionManager.#field_6676[arg0 & TransmissionManager.#field_6667];
    }

    // 831 obf: bootstrap.bcc._ngp
    static method_3603(arg0: unknown): void {
        TransmissionManager.#field_6678[TransmissionManager.#field_6679++ & TransmissionManager.#field_6667] = arg0;
    }

    // 831 obf: bootstrap.bcc._gux
    static method_2221(): number {
        return TransmissionManager.#field_6679;
    }

    // 831 obf: bootstrap.bcc._ngq
    static method_3827(arg0: number): unknown {
        return TransmissionManager.#field_6678[arg0 & TransmissionManager.#field_6667];
    }

    // 831 obf: bootstrap.bcc._ngr
    static method_2063(): void {
        TransmissionManager.#field_6680 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._ngs
    static method_3828(): number {
        return TransmissionManager.#field_6680;
    }

    // 831 obf: bootstrap.bcc._ngt
    static method_2108(): void {
        TransmissionManager.#field_6681 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._ngv
    static method_3829(): number {
        return TransmissionManager.#field_6681;
    }

    // 831 obf: bootstrap.bcc._ngx
    static method_3570(): void {
        TransmissionManager.#field_6682 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._ngz
    static method_3830(): number {
        return TransmissionManager.#field_6682;
    }

    // 831 obf: bootstrap.bcc._nha
    static method_3831(): void {
        TransmissionManager.#field_6683 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhc
    static method_3832(): number {
        return TransmissionManager.#field_6683;
    }

    // 831 obf: bootstrap.bcc._nhd
    static method_3833(): void {
        TransmissionManager.#field_6684 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhe
    static method_3834(): number {
        return TransmissionManager.#field_6684;
    }

    // 831 obf: bootstrap.bcc._nhf
    static method_3835(): void {
        TransmissionManager.#field_6685 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhg
    static method_3836(): number {
        return TransmissionManager.#field_6685;
    }

    // 831 obf: bootstrap.bcc._nhi
    static method_2025(): void {
        TransmissionManager.#field_6686 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhj
    static method_3837(): number {
        return TransmissionManager.#field_6686;
    }

    // 831 obf: bootstrap.bcc._nhl
    static method_3787(): void {
        TransmissionManager.#field_6687 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nho
    static method_3838(): number {
        return TransmissionManager.#field_6687;
    }

    // 831 obf: bootstrap.bcc._nhq
    static method_3788(): void {
        TransmissionManager.#field_6688 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhs
    static method_3839(): number {
        return TransmissionManager.#field_6688;
    }

    // 831 obf: bootstrap.bcc._nhu
    static method_2742(): void {
        TransmissionManager.#field_6689 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhw
    static method_3840(): number {
        return TransmissionManager.#field_6689;
    }

    // 831 obf: bootstrap.bcc._nhx
    static method_3068(): void {
        TransmissionManager.#field_6690 = TransmissionManager.#field_6665;
    }

    // 831 obf: bootstrap.bcc._nhz
    static method_3841(): number {
        return TransmissionManager.#field_6690;
    }

    // 831 obf: bootstrap.bcc._cbr
    static method_1898(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            TransmissionManager.#method_5069();
        } else if (arg1 === ClientState.field_555) {
            TransmissionManager.#method_5069();
        }
    }

    // 831 obf: bootstrap.bcc._sg
    static method_434(arg0: number): void {
        TransmissionManager.#field_6665 = arg0;
    }
}
