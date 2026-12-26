import { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _bf = init

// 858 obf: bootstrap.fk.b
const field_3490 = 7;

// 858 obf: bootstrap.fk
export class Js5Index {
    // 858 obf: bootstrap.fk._mqg
    archiveChecksum: unknown;
    // 858 obf: bootstrap.fk._mqi
    field_1023: unknown;
    // 858 obf: bootstrap.fk._mqh
    field_1024!: number;
    // 858 obf: bootstrap.fk._nhe
    groupCount!: number;
    // 858 obf: bootstrap.fk._ngi
    private groupIds: Uint32Array | null;
    // 858 obf: bootstrap.fk._ngj
    private groupNamesLookup: number[] | null;
    // 858 obf: bootstrap.fk._ngk
    private highestGroupId: number;
    // 858 obf: bootstrap.fk._ngl
    private groupsCompressedCrc: Int32Array | null;
    // 858 obf: bootstrap.fk._ngm
    private groupsDecompressedCrc: Int32Array | null;
    // 858 obf: bootstrap.fk._ngo
    private groupsWhirlpool: Packet[] | null;
    // 858 obf: bootstrap.fk._ngp
    private groupsVersion: Int32Array | null;
    // 858 obf: bootstrap.fk._ngr
    private groupsDecompressedSize: Int32Array | null;
    // 858 obf: bootstrap.fk._ngt
    private groupsCompressedSize: Int32Array | null;
    // 858 obf: bootstrap.fk._ngv
    private groupsFileCount: Int32Array | null;
    // 858 obf: bootstrap.fk._ngw
    private groupFileIds: Int32Array[] | null;
    // 858 obf: bootstrap.fk._ngx
    private groupFileExists: number[][] | null;
    // 858 obf: bootstrap.fk._ngy
    readonly field_1025: null;
    // 858 obf: bootstrap.fk._nha
    readonly field_1026: null;
    // 858 obf: bootstrap.fk._nhc
    private groupsFileArrayLength: Int32Array | null;
    // 858 obf: bootstrap.fk._nhx
    field_1027!: null;

    // 858 obf: bootstrap.fk.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._mqg
        archiveChecksum: unknown;
        // 858 obf: bootstrap._mqi
        field_1023: unknown;
        // 858 obf: bootstrap._mqh
        field_1024: number;
        // 858 obf: bootstrap._efb
        packet: Packet;
    }) {
        this.field_1023 = null;

        this.groupIds = null;
        this.groupNamesLookup = null;
        this.highestGroupId = -1;
        this.groupsCompressedCrc = null;
        this.groupsDecompressedCrc = null;
        this.groupsWhirlpool = null;
        this.groupsVersion = null;
        this.groupsDecompressedSize = null;
        this.groupsCompressedSize = null;
        this.groupsFileCount = null;
        this.groupFileIds = null;
        this.groupFileExists = null;
        this.field_1025 = null;
        this.field_1026 = null;
        this.groupsFileArrayLength = null;
        this.method_7(arg0);
    }

    // 858 obf: bootstrap.fk._bf
    method_7(arg0: {
        // 858 obf: bootstrap._mqg
        archiveChecksum: unknown;
        // 858 obf: bootstrap._mqi
        field_1023: unknown;
        // 858 obf: bootstrap._mqh
        field_1024: number;
        // 858 obf: bootstrap._efb
        packet: Packet;
    }): void {
        let var1: Packet;

        let var2: number;
        let var3: number;
        let var4: number;

        if (arg0.archiveChecksum !== undefined && arg0.field_1023 !== undefined && arg0.field_1024 !== undefined && arg0.packet !== undefined) {
            this.archiveChecksum = arg0.archiveChecksum;
            this.field_1023 = arg0.field_1023;
            this.field_1024 = arg0.field_1024;
            var1 = arg0.packet;
            var1.setPos(0);
            const var5 = var1.g1();
            if (var5 < field_3490 || var5 > field_3490) {
                throw new Error('1398 ' + var5);
            }
            this.field_1024 = var1.g4s();
            const var6 = var1.g1();
            let var7 = false;
            if ((var6 & 1) === 1) {
                var7 = true;
            }
            let var8 = false;
            if ((var6 & 2) === 2) {
                var8 = true;
            }
            let var9 = false;
            if ((var6 & 4) === 4) {
                var9 = true;
            }
            let var10 = false;
            if ((var6 & 8) === 8) {
                var10 = true;
            }
            const requireBytes = (count: number) => {
                if (var1.getRemaining() < count) {
                    throw new Error('Truncated JS5 archive index');
                }
            };
            this.groupCount = var1.gSmart2or4();
            requireBytes(this.groupCount * 2);
            var3 = 0;
            var2 = 0;
            var4 = 0;
            this.groupIds = new Uint32Array(this.groupCount);
            for (var2 = 0; var2 < this.groupCount; var2++) {
                var3 += var1.gSmart2or4();
                this.groupIds[var2] = var3;
                if (var3 > this.highestGroupId) {
                    this.highestGroupId = var3;
                }
            }
            requireBytes(this.groupCount * 4);
            const var11 = this.highestGroupId + 1;
            this.groupsCompressedCrc = new Int32Array(var11);
            if (var10) {
                this.groupsDecompressedCrc = new Int32Array(var11);
            }
            if (var8) {
                this.groupsWhirlpool = new Array<Packet>(var11);
            }
            this.groupsVersion = new Int32Array(var11);
            this.groupsFileCount = new Int32Array(var11);
            this.groupsFileArrayLength = new Int32Array(var11);
            if (var7) {
                (this.groupNamesLookup as number[] | Record<number, number> | null) = {};
                for (var2 = 0; var2 < this.groupCount; var2++) {
                    const var12 = var1.g4s();
                    (this.groupNamesLookup as (number[] | null) & Record<string, number>)[var12.toString()] = this.groupIds[var2];
                }
            }
            for (var2 = 0; var2 < this.groupCount; var2++) {
                this.groupsCompressedCrc[this.groupIds[var2]] = var1.g4s();
            }
            if (var10) {
                for (var2 = 0; var2 < this.groupCount; var2++) {
                    this.groupsDecompressedCrc![this.groupIds[var2]] = var1.g4s();
                }
            }
            if (var8) {
                requireBytes(this.groupCount * 64);
                for (const group of this.groupIds) {
                    const digest = new Packet(64);
                    var1.gArrayBuffer(digest.getData(), 0, 64);
                    this.groupsWhirlpool![group] = digest;
                }
            }
            if (var9) {
                this.groupsDecompressedSize = new Int32Array(var11);
                this.groupsCompressedSize = new Int32Array(var11);
                for (var2 = 0; var2 < this.groupCount; var2++) {
                    this.groupsDecompressedSize[this.groupIds[var2]] = var1.g4s();
                    this.groupsCompressedSize[this.groupIds[var2]] = var1.g4s();
                }
            }
            for (var2 = 0; var2 < var11; var2++) {
                this.groupsVersion[var2] = -1;
            }
            for (var2 = 0; var2 < this.groupCount; var2++) {
                this.groupsVersion[this.groupIds[var2]] = var1.g4s();
            }
            for (var2 = 0; var2 < this.groupCount; var2++) {
                this.groupsFileCount[this.groupIds[var2]] = var1.gSmart2or4();
            }
            for (var2 = 0; var2 < this.groupCount; var2++) {
                const var13 = this.groupIds[var2];
                const var14 = this.groupsFileCount[var13];
                let var15 = 0;
                let var16 = -1;
                requireBytes(var14 * 2);
                const var17 = new Int32Array(var14);
                const var18 = new Array<number>(var14);
                for (var4 = 0; var4 < var14; var4++) {
                    var15 += var1.gSmart2or4();
                    var17[var4] = var15;
                    var18[var15] = 1;
                    if (var15 > var16) {
                        var16 = var15;
                    }
                }
                this.groupsFileArrayLength[var13] = var16 + 1;
                if (var16 + 1 !== var14) {
                    if (this.groupFileIds === null) {
                        this.groupFileIds = new Array<Int32Array>(var11);
                        this.groupFileExists = new Array<number[]>(var11);
                    }
                    this.groupFileIds[var13] = var17;
                    this.groupFileExists![var13] = var18;
                }
            }
            requireBytes(0);
        } else {
            throw new Error('1400 ');
        }
    }

    // 858 obf: bootstrap.fk._nhf
    method_1008(): number {
        return this.field_1024;
    }

    // 858 obf: bootstrap.fk._nhh
    getGroupCount(): number {
        return this.groupCount;
    }

    // 858 obf: bootstrap.fk._nhj
    getHighestGroupId(): number {
        return this.highestGroupId;
    }

    // 858 obf: bootstrap.fk._nhk
    getGroupFileCount(arg0: number): number {
        return this.groupsFileCount![arg0];
    }

    // 858 obf: bootstrap.fk._nhn
    getGroupFileArrayLength(arg0: number): number {
        return this.groupsFileArrayLength![arg0];
    }

    // 858 obf: bootstrap.fk._nho
    method_1009(): unknown {
        return this.archiveChecksum;
    }

    // 858 obf: bootstrap.fk._nhq
    getCRC(arg0: number): number {
        return this.groupsCompressedCrc![arg0];
    }

    // 858 obf: bootstrap.fk._nhs
    getVersion(arg0: number): number {
        return this.groupsVersion![arg0];
    }

    // 858 obf: bootstrap.fk._nht
    method_1010(arg0: number): Packet | null {
        if (this.groupsWhirlpool === null) {
            return null;
        } else {
            return this.groupsWhirlpool[arg0] ?? null;
        }
    }

    // 858 obf: bootstrap.fk._ejl
    getGroupId(arg0: string): number {
        return this.groupNamesLookup![StringTools.hash32(arg0)];
    }

    // 858 obf: bootstrap.fk._nhv
    getGroupNamesLookup(arg0: number): number {
        return this.groupNamesLookup![arg0];
    }

    // 858 obf: bootstrap.fk._nhw
    method_1011(): void {
        this.field_1027 = null;
        this.groupNamesLookup = null;
    }

    // 858 obf: bootstrap.fk._nhy
    method_1012(): Uint32Array | null {
        return this.groupIds;
    }

    // 858 obf: bootstrap.fk._nia
    method_703(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.doesGroupExist(arg0)) {
            return undefined;
        }
        if (this.groupFileIds !== null && this.groupFileIds[arg0] !== undefined && this.groupFileIds[arg0] !== null) {
            return this.groupFileIds[arg0];
        }
        const var1 = new Uint32Array(this.groupsFileCount![arg0]);
        for (let var2 = 0; var2 < var1.length; var2++) {
            var1[var2] = var2;
        }
        return var1;
    }

    // 858 obf: bootstrap.fk._nic
    method_702(arg0: number): boolean {
        if (!this.doesGroupExist(arg0)) {
            throw new Error('1401 ');
        }
        if (this.groupFileIds === null || this.groupFileIds[arg0] === undefined || this.groupFileIds[arg0] === null) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.fk._nie
    doesGroupExist(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.highestGroupId) {
            return false;
        }
        if (this.groupsVersion![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.fk._nig
    doesFileExist(arg0: number, arg1?: number): boolean {
        if (!this.doesGroupExist(arg0) || arg1 === undefined) {
            return false;
        }
        let var1: Int32Array | null = null;
        if (this.groupFileIds !== null) {
            var1 = this.groupFileIds[arg0];
        }
        if (this.groupFileIds === null || var1 === undefined) {
            if (arg1 >= 0 && arg1 < this.groupsFileArrayLength![arg0]) {
                return true;
            } else {
                return false;
            }
        } else {
            return this.groupFileExists![arg0][arg1] === 1;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
