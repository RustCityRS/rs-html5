// 858 f.dxn, g.fao, bootstrap.bkt (module 80)
import type { Packet } from '../bytepacking/Packet';
import { PalettedSpriteData, type PalettedSpritePixels } from './PalettedSpriteData';
import { SpriteData } from './SpriteData';

export class RAWDecoder {
    static loadSprite(k: Packet) {
        return j(k)[0];
    }

    static loadSpriteGroup(k: Packet) {
        return j(k);
    }
}

const e = 0;
const g = 1;
const a = 0;

function j(packet: Packet) {
    let J: number;
    let L: PalettedSpritePixels;
    let t: number;
    let B: number;
    let A: number;
    let q: number;

    packet.setPos(packet.getSize() - 2);
    const M = packet.g2();
    const N = M & 32767;
    const o = M >> 15;
    const k = new Array<PalettedSpriteData | SpriteData>(N);
    if (o === a) {
        const u = new Array<PalettedSpritePixels>(N);
        for (J = 0; J < N; J++) {
            u[J] = { width: 0, height: 0, image: undefined, palette: undefined };
        }
        packet.setPos(packet.getSize() - 7 - N * 8);
        const G = packet.g2(),
            m = packet.g2();
        const z = (packet.g1() & 255) + 1;
        for (J = 0; J < N; J++) {
            u[J].paddingLeft = packet.g2();
        }
        for (J = 0; J < N; J++) {
            u[J].paddingTop = packet.g2();
        }
        for (J = 0; J < N; J++) {
            u[J].width = packet.g2();
        }
        for (J = 0; J < N; J++) {
            u[J].height = packet.g2();
        }
        for (J = 0; J < N; J++) {
            L = u[J];
            L.paddingRight = G - L.width - L.paddingLeft;
            L.paddingBottom = m - L.height - L.paddingTop;
        }
        packet.setPos(packet.getSize() - 7 - N * 8 - (z - 1) * 3);
        const r = new Array<number>(z);
        for (let P = 1; P < z; P++) {
            r[P] = packet.g3();
            if (r[P] === 0) {
                r[P] = 1;
            }
        }
        for (J = 0; J < N; J++) {
            u[J].palette = r;
        }
        packet.setPos(0);
        for (J = 0; J < N; J++) {
            L = u[J];
            const F = L.width * L.height;
            L.image = new Uint8Array(F);
            const s = packet.g1();
            if ((s & 2) == 0) {
                if ((s & 1) == 0) {
                    for (t = 0; t < F; t++) {
                        L.image[t] = packet.g1();
                    }
                } else {
                    for (B = 0; B < L.width; B++) {
                        for (A = 0; A < L.height; A++) {
                            L.image[B + A * L.width] = packet.g1();
                        }
                    }
                }
            } else {
                let C = false;
                L.alpha = new Uint8Array(F);
                if ((s & 1) == 0) {
                    for (t = 0; t < F; t++) {
                        L.image[t] = packet.g1();
                    }
                    for (t = 0; t < F; t++) {
                        q = L.alpha[t] = packet.g1();
                        C = C || q != -1;
                    }
                } else {
                    for (B = 0; B < L.width; B++) {
                        for (A = 0; A < L.height; A++) {
                            L.image[B + A * L.width] = packet.g1();
                        }
                    }
                    for (B = 0; B < L.width; B++) {
                        for (A = 0; A < L.height; A++) {
                            q = L.alpha[B + A * L.width] = packet.g1();
                            C = C || q != -1;
                        }
                    }
                }
                if (!C) {
                    L.alpha = undefined;
                }
            }
            k[J] = new PalettedSpriteData(L);
        }
    } else {
        packet.setPos(0);
        const O = packet.g1();
        if (O == e) {
            const K = packet.g1() === 1;
            const I = packet.g2();
            const E = packet.g2();
            for (J = 0; J < N; J++) {
                const H = new Uint8Array(I * E * 4);
                for (let P = 0; P < I * E; P++) {
                    const D = packet.g3();
                    H[P * 4 + 0] = (D >> 16) & 255;
                    H[P * 4 + 1] = (D >> 8) & 255;
                    H[P * 4 + 2] = D & 255;
                    H[P * 4 + 3] = 255;
                }
                if (K) {
                    for (let P = 0; P < I * E; P++) {
                        H[P * 4 + 3] = packet.g1();
                    }
                }
                k[J] = new SpriteData({
                    width: I,
                    height: E,
                    image: H
                });
            }
        } else if (O == g) {
            throw new Error('1693 ');
        } else {
            throw new Error('1694 ' + O);
        }
    }
    return k;
}
