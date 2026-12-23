// 858 f.dgq, g.frv, bootstrap.sn (module 135)
import type { TextureManager, TextureRenderer } from '../textures/TextureManager';
import type { SpriteAtlasReference } from './SpriteAtlasReference';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';

export interface SpriteSlot {
    member1290: number;
    member1291: number;
    member1292: number;
    member1293: number;
    member493: number;
    member495: number;
    member494: number;
    member496: number;
    member1295: { left: number; right: number; top: number; bottom: number };
    member1294: number;
    member1296: number;
    referencers?: number;
}

export interface SpriteImage {
    rgba: ArrayBuffer;
    member1294: number;
    member1295: { left: number; right: number; top: number; bottom: number };
}

export interface PackedSprite {
    member1280: string;
    member1287: SpriteSlot;
    member1288?: SpriteAtlasReference[];
    member1503?: number;
}

export class SpriteAtlasManager {
    private readonly j: number = 2048;
    private readonly c: number = 15000;

    private i: RectanglePacker;

    private readonly s: number;
    private readonly o: Record<string, SpriteSlot> = {};
    private readonly g: Record<string, SpriteAtlasReference[]> = {};
    private readonly d: Record<string, number> = {};
    private readonly texture2D: Texture2D;

    constructor(options: { rt7Core: TextureRenderer; textureManager: typeof TextureManager; id: number }) {
        let rt7Core: TextureRenderer;

        rt7Core = options.rt7Core;

        this.s = options.id;
        this.y();
        const x = this.j * this.j;
        const q = new Uint32Array(x);
        this.texture2D = new Texture2D(rt7Core, this.j, this.j, q.buffer, false, true, true, false);
        this.texture2D.uploadState();
    }

    getID() {
        return this.s;
    }

    getTexture2D() {
        return this.texture2D;
    }

    member1278() {
        return false;
    }

    member1276() {
        return this.i.member1276();
    }

    member1279(z: SpriteAtlasReference) {
        const A = z.member1280;
        if (this.g[A] === undefined) {
            this.g[A] = new Array(0);
        } else if (this.g[A].length === 0 && this.d[A] !== undefined) {
            delete this.d[A];
        }
        this.g[A].push(z);
    }

    member1281(A: SpriteAtlasReference) {
        const B = A.member1280;
        if (--this.o[B].referencers < 1) {
            this.v(B);
        }
        for (let z = 0; z < this.g[B].length; z++) {
            if (this.g[B][z] === A) {
                this.g[B].splice(z, 1);
                break;
            }
        }
        if (this.g[B].length === 0) {
            this.v(B);
        }
    }

    member1283(z: number) {
        return this.o[z] !== undefined;
    }

    member1284(A: number, z: number) {
        return this.i.member1271(A, z);
    }

    member1285(z: number) {
        return this.o[z];
    }

    member1286() {
        const A = new Array<PackedSprite>(0);
        for (const z in this.o) {
            if (this.d[z] === undefined) {
                A.push({
                    member1280: z,
                    member1287: this.o[z],
                    member1288: this.g[z]
                });
            }
        }
        return A;
    }

    member1289(A: { x: number; y: number; w: number; h: number; id: number }, z: number, B: SpriteImage) {
        this.texture2D.updateRegion(A.x, A.y, A.w, A.h, false, new Uint8Array(B.rgba));
        this.o[z] = {
            member1290: A.x,
            member1291: A.y,
            member1292: A.w,
            member1293: A.h,
            member493: (A.x + B.member1294) / this.j,
            member495: (A.x + A.w - B.member1294) / this.j,
            member494: (A.y + B.member1294) / this.j,
            member496: (A.y + A.h - B.member1294) / this.j,
            member1295: B.member1295,
            member1294: B.member1294,
            member1296: A.id
        };
    }

    member1297() {
        const B = new Array<number>(0);
        const z = new Array<number>(0);
        for (const A in this.o) {
            if (this.d[A] !== undefined) {
                B.push(this.o[A].member1296);
            } else {
                z.push(this.o[A].member1296);
            }
        }
        return {
            available: this.i.member1274(),
            member1298: this.i.member1275(z),
            member1299: this.i.member1275(B)
        };
    }

    mainLogic(z: number) {
        for (const A in this.d) {
            if (this.d[A] < z) {
                this.h(A);
                delete this.d[A];
            }
        }
    }

    getTextureId() {
        return this.texture2D.getTextureId();
    }

    destroy() {
        this.texture2D.destroy();
    }

    private v(z: number) {
        this.d[z] = Date.now() + this.c;
    }

    private h(A: string) {
        const z = this.o[A];
        this.i.member1273(z.member1296);
        delete this.o[A];
    }

    private y() {
        this.i = new RectanglePacker({
            width: this.j,
            height: this.j
        });
    }
}
