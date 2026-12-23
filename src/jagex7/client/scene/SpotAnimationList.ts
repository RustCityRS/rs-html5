// 858 bootstrap.rf (module 707)
import type { PathingEntity } from './entities/PathingEntity';
import type { AnimationDependencies } from '../../game/runetek5/scene/entities/AnimationDependencies';
import type { Client } from '../../../Client';
import { IndexedList } from '../../datastructure/IndexedList';
import { vec3 } from '../../glMatrix/vec3';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation, type SpotAnimationRequest } from './entities/SpotAnimation';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';

export class SpotAnimationList {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(n: number, m: number) {
        let k = j.getFirst();
        while (k !== undefined) {
            k.destroy();
            k = j.getNext();
        }
        j.reset();
    }

    static mainDraw() {
        const gameCycle = client.gameStateManager.getGameCycle();
        let k = j.getFirst();
        while (k !== undefined) {
            k.build(gameCycle);
            if (k.member1999()) {
                k.destroy();
                j.remove();
            }
            k = j.getNext();
        }
    }

    static add(m: SpotAnimationRequest) {
        if (m.entity !== null && m.slotID === undefined) {
            throw new Error('1354 ');
        }
        let k = null;
        const graphNode = new GraphNode();
        const activeWorld = client.sceneManager.getActiveWorld();
        if (m.entity === null) {
            if (activeWorld !== null) {
                k = activeWorld.getSceneRootNode();
            }
        } else {
            k = m.entity.getNode();
        }
        k.addChild(graphNode);
        const o = new SpotAnimation({ ...m, client, parent: m.entity, world: activeWorld, node: graphNode });
        graphNode.setEntity(o);
        if (m.entity === null) {
            j.member2038(o);
        } else {
            m.entity.member7705(o, m.slotID);
        }
    }

    static member6337(m: SpotAnimationRequest) {
        if (m.slotID === undefined) {
            throw new Error('1355 ');
        }
        let k = true;
        const n = m.entity.member7704(m.slotID);
        if (n !== undefined && m.member6315 !== -1) {
            if (n.getSpotId() === m.member6315) {
                const configType = client.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, m.member6315);
                if (configType !== null && configType.getLoop()) {
                    if (n.member2903() === AnimationConstants.member371 || n.member2903() === AnimationConstants.member373) {
                        k = false;
                    }
                }
            } else {
                const s = client.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, m.member6315);
                if (s !== null) {
                    const r = client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, s.getSeq());
                    const o = n.member8350();
                    if (r !== null && o !== null) {
                        if (o.getPriority() > r.getPriority()) {
                            k = false;
                        }
                    }
                }
            }
        }
        if (k) {
            if (n !== undefined) {
                n.destroy();
                m.entity.member7705(undefined, m.slotID);
            }
            if (m.member6315 !== -1) {
                SpotAnimationList.add(m);
            }
        }
    }

    static applySpotAnimation(
        u: number,
        t: number,
        o: number,
        q: number,
        s: number,
        k: boolean,
        m: PathingEntity,
        r: number,
        n?: AnimationDependencies
    ) {
        SpotAnimationList.member6337({
            member6315: u,
            delay: o,
            member6322: 0,
            member6323: 0,
            member6331: t,
            level: m.getLevel(),
            member1788: q,
            member6332: k,
            entity: m,
            slotID: r,
            member4259: n
        });
    }

    static member9935(n: number, k: number) {
        let m = j.getFirst();
        while (m !== undefined) {
            if (m.getStandalone()) {
                m.getNode().getTranslation(g);
                if (g[0] === n && g[2] === k) {
                    return m;
                }
            }
            m = j.getNext();
        }
        return null;
    }

    static member6330(n: number, k: number) {
        const m = SpotAnimationList.member9935(n, k);
        if (m !== null) {
            m.destroy();
            j.remove();
        }
    }
}
let client: typeof Client;
const j = new IndexedList<SpotAnimation>();
const g = vec3.create();
