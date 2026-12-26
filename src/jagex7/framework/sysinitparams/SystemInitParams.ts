// 858 obf: bootstrap.bxd.a
// 858 obf: bootstrap.bxd
export class SystemInitParams {
    #field_1 = 629145600;
    #field_2 = '';
    #field_3: {} | undefined;
    #field_4: unknown;
    #field_5: unknown;
    #field_6: unknown;
    #field_7 = false;
    #field_8: unknown;
    #field_9 = true;

    // 858 obf: bootstrap.bxd._edx
    getMaxDiskCacheSizeMB(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.bxd._edy
    setMaxDiskCacheSizeMB(arg0: number): void {
        if (arg0 >= 0) {
            this.#field_1 = arg0;
        } else {
            throw new Error('983 ');
        }
    }

    // 858 obf: bootstrap.bxd._edz
    getWorkerPrefix(): string {
        return this.#field_2;
    }

    // 858 obf: bootstrap.bxd._eeb
    setWorkerPrefix(arg0?: string): void {
        if (arg0 !== null && arg0 !== undefined) {
            this.#field_2 = arg0;
        } else {
            throw new Error('984 ');
        }
    }

    // 858 obf: bootstrap.bxd._eec
    getGameLogSpecs(): {} | undefined {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bxd._eed
    setGameLogSpecs(arg0?: unknown): void {
        if (arg0 !== null && arg0 !== undefined) {
            this.#field_3 = arg0;
        } else {
            throw new Error('985 ');
        }
    }

    // 858 obf: bootstrap.bxd._eee
    getModeWhere(): unknown {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bxd._eef
    setModeWhere(arg0: unknown): void {
        this.#field_5 = arg0;
    }

    // 858 obf: bootstrap.bxd._eeg
    getModeGame(): unknown {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bxd._eei
    setModeGame(arg0: unknown): void {
        this.#field_6 = arg0;
    }

    // 858 obf: bootstrap.bxd._eek
    isSecure(): boolean {
        return this.#field_7;
    }

    // 858 obf: bootstrap.bxd._eel
    setSecure(arg0: boolean): void {
        this.#field_7 = arg0;
    }

    // 858 obf: bootstrap.bxd._eem
    method_841(): unknown {
        return this.#field_8;
    }

    // 858 obf: bootstrap.bxd._eeo
    method_842(arg0: unknown): void {
        this.#field_8 = arg0;
    }

    // 858 obf: bootstrap.bxd._eeq
    getQuitURL(): unknown {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bxd._ees
    setQuitURL(arg0: unknown): void {
        this.#field_4 = arg0;
    }

    // 858 obf: bootstrap.bxd._eeu
    method_843(): boolean {
        return this.#field_9;
    }

    // 858 obf: bootstrap.bxd._eew
    method_844(arg0: boolean): void {
        this.#field_9 = arg0;
    }
}
