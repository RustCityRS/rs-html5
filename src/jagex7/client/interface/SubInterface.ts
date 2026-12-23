// 858 bootstrap.blk (module 547)
export interface SubInterfaceOptions {
    itf: number;
    layer$1: number;
    kind: number;
    member8688: boolean;
}

export class SubInterface {
    private active = false;

    private readonly interfaceId: number;

    private combinedId: number;

    private readonly kind: number;
    private readonly clientOpened: boolean;

    constructor(options: SubInterfaceOptions) {
        this.interfaceId = options.itf;
        this.combinedId = options.layer$1;
        this.kind = options.kind;
        this.clientOpened = options.member8688;
    }

    member3224() {
        return this.active;
    }

    member8681(i: boolean) {
        this.active = i;
    }

    getInterfaceID() {
        return this.interfaceId;
    }

    getCombinedID() {
        return this.combinedId;
    }

    member8682(i: number) {
        this.combinedId = i;
    }

    member8683() {
        return this.kind;
    }

    member8684() {
        return this.clientOpened;
    }

    member8685(): boolean | undefined {
        return undefined;
    }
}
