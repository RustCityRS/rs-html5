// 858 g.fns, bootstrap.bsv (module 205)
import { Packet } from '../../../../../bytepacking/Packet';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
export class BuildModelWorker {
    member2603: Model | ReturnType<typeof ModelRaw> = null;
    member2604: boolean = false;
    textureAtlasesInfo: TextureAtlasesInfo = null;
    member2375: ModelRT7 = null;
    declare member2596: any;
    declare mirror: any;
    declare recol_s: Uint32Array;
    declare recol_d: Uint32Array;
    declare member2601: Uint32Array;
    declare member2602: Uint32Array;
    declare resize: Float32Array;
    declare member2165: any;
    declare member2597: any[];
    declare name: string;
    constructor(b) {
        this.member2494(b);
    }
    member2494(packet) {
        this.member2596 = packet.g1() === 1;
        this.mirror = packet.g1() === 1;
        const i = packet.g1();
        if (i > 0) {
            this.recol_s = new Uint32Array(i);
            for (var b = 0; b < i; b++) {
                this.recol_s[b] = packet.g2();
            }
        }
        const c = packet.g1();
        if (c > 0) {
            this.recol_d = new Uint32Array(c);
            for (var b = 0; b < c; b++) {
                this.recol_d[b] = packet.g2();
            }
        }
        const h = packet.g1();
        if (h > 0) {
            this.member2601 = new Uint32Array(h);
            for (var b = 0; b < h; b++) {
                this.member2601[b] = packet.g2();
            }
        }
        const g = packet.g1();
        if (g > 0) {
            this.member2602 = new Uint32Array(g);
            for (var b = 0; b < g; b++) {
                this.member2602[b] = packet.g2();
            }
        }
        if (packet.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = packet.g2s();
            this.resize[1] = packet.g2s();
            this.resize[2] = packet.g2s();
        }
        this.member2165 = packet.g2s();
        this.member2597 = new Array(packet.g1());
        for (var b = 0; b < this.member2597.length; b++) {
            const e = packet.g4();
            this.member2597[b] = new ArrayBuffer(e);
            packet.gArrayBuffer(this.member2597[b], 0, e);
        }
        this.name = '';
    }
    member2541(d, b, c) {}
    member2542(textureAtlasesInfo, b) {
        this.textureAtlasesInfo = textureAtlasesInfo;
        this.member2604 = false;
    }
    service(j, h) {
        if (this.member2603 === null) {
            const d = new Array(0);
            let i = 0;
            for (let g = 0; g < this.member2597.length; g++) {
                const packet = new Packet(undefined, this.member2597[g]);
                const b = packet.g1();
                packet.setPos(0);
                var model;
                if (b === HillChange.member1859) {
                    model = new Model(packet);
                    if (model.member2197() < 13) {
                        model.member2226(2);
                    }
                } else if (b === HillChange.member1860) {
                    model = ModelRaw({
                        data: packet
                    });
                } else {
                    throw new Error('1409 ' + b + '1409 ' + this.member2597.length);
                }
                d.push(model);
                i++;
            }
            if (d.length === 1) {
                this.member2603 = d[0];
            } else if (d[0].member1886() === HillChange.member1859) {
                this.member2603 = new Model(undefined, d);
            } else {
                this.member2603 = ModelRaw({
                    member1876: d
                });
            }
            // Only the legacy Model format exposes mutable geometry operations.
            if (this.member2603 instanceof Model) {
                if (this.mirror) {
                    this.member2603.member2227();
                }
                if (this.recol_s !== undefined && this.recol_d !== undefined) {
                    this.member2603.member2228(this.recol_s, this.recol_d);
                }
                if (this.member2601 !== undefined && this.member2602 !== undefined) {
                    this.member2603.member2230(this.member2601, this.member2602);
                }
                if (this.member2165 !== undefined) {
                    this.member2603.member2232(this.member2165);
                }
                if (this.resize !== undefined) {
                    this.member2603.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
                }
            }
        }
        if (this.textureAtlasesInfo === null) {
            const k = this.member2603.member1885(BillboardManager);
            if (k.length > 0) {
                if (!this.member2604) {
                    this.textureAtlasesInfo = j.member2605(k, h);
                    this.member2604 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = new TextureAtlasesInfo({
                    empty: true
                });
            }
        }
        if (this.member2603.member1886() === HillChange.member1859) {
            this.member2375 = new ModelRT7(this.member2603, undefined, undefined, this.textureAtlasesInfo);
        } else {
            this.member2375 = new ModelRT7(undefined, this.member2603, undefined, this.textureAtlasesInfo);
        }
        return true;
    }
    serializeForTransfer(packet) {
        this.member2375.serializeToPacket(packet);
        if (this.member2596 && this.member2603 instanceof Model) {
            packet.p1(1);
            this.member2603.serializeToPacket(packet);
        } else {
            packet.p1(0);
        }
    }
    tidyup() {
        this.member2375.destroy();
    }
}
