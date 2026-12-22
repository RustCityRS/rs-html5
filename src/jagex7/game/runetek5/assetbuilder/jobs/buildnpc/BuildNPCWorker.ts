// 858 f.dnl (module 196)
import { Packet } from '../../../../../bytepacking/Packet';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import type { BuildNPCMain } from './BuildNPCMain';

type BuildNPCRequest = NonNullable<ReturnType<BuildNPCMain['runFirst']>>['member2865'];

export function BuildNPCWorker({ request }: { request: BuildNPCRequest }) {
    const m = {} as {
        name: string;
        receiveConfigList: (v?: any, x?: any, u?: any) => void;
        member1648: (u?: any, v?: any) => void;
        service: (F?: any, D?: any) => any;
    };
    const {
        member2597: models,
        member8479: scales,
        member8480: rotations,
        member8481: translations,
        recol_s: recolourFrom,
        recol_d: recolourTo,
        member2601: retextureFrom,
        member2602: retextureTo,
        resize,
        member2165: ambient
    } = request;
    let model = null;
    let k = false;
    let textureAtlasesInfo = null;
    if (models === undefined) throw new Error('1842 ');
    m.name = '';
    m.receiveConfigList = function (v, x, u) {};
    const b = m.receiveConfigList;
    m.member1648 = function (u, v) {
        textureAtlasesInfo = u;
        k = false;
    };
    const s = m.member1648;
    m.service = function (F, D) {
        if (model === null) {
            const z = new Array(0);
            for (let B = 0; B < models.length; B++) {
                const packet = new Packet(undefined, models[B]);
                const u = packet.g1();
                packet.setPos(0);
                var v;
                if (u === HillChange.member1859) {
                    v = new Model(packet);
                    if (v.member2197() < 13) {
                        v.member2226(2);
                    }
                    if (scales !== undefined && scales[B] !== undefined && scales[B] !== 0) {
                        v.scale(scales[B], scales[B], scales[B]);
                    }
                    if (rotations !== undefined && rotations[B] !== undefined) {
                        v.rotate(rotations[B]);
                    }
                    if (translations !== undefined && translations[B] !== undefined) {
                        v.translate(translations[B]);
                    }
                } else if (u === HillChange.member1860) {
                    v = ModelRaw({
                        data: packet
                    });
                } else {
                    throw new Error('1843 ' + u);
                }
                z.push(v);
            }
            if (z.length === 1) {
                model = z[0];
            } else if (z[0].member1886() === HillChange.member1859) {
                model = new Model(undefined, z);
            } else {
                model = ModelRaw({
                    member1876: z
                });
            }
            if (recolourFrom !== undefined && recolourFrom !== null) {
                model.member2228(recolourFrom, recolourTo);
            }
            if (retextureFrom !== undefined && retextureFrom !== null) {
                model.member2230(retextureFrom, retextureTo);
            }
            if (resize !== undefined && resize !== null) {
                model.scale(resize[0] / 128, resize[1] / 128, resize[2] / 128);
            }
            if (ambient !== undefined) {
                model.member2232(ambient);
            }
        }
        if (textureAtlasesInfo === null) {
            const E = model.member1885(BillboardManager);
            if (E.length > 0) {
                if (!k) {
                    F.member1654(E, D);
                    k = true;
                }
                return null;
            } else {
                textureAtlasesInfo = new TextureAtlasesInfo({
                    empty: true
                });
            }
        }
        if (model.member1886() === HillChange.member1859) {
            var G = new ModelRT7(model, undefined, undefined, textureAtlasesInfo);
        } else {
            var G = new ModelRT7(undefined, model, undefined, textureAtlasesInfo);
        }
        const x = new Array(0);
        const y = {
            member680: G.serialize(false, x),
            member2603: model.serialize(false, x)
        };
        return {
            member1658: y,
            member1659: x
        };
    };
    const o = m.service;
    return m;
}
