// 858 bootstrap.boi (module 474)
import type { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import type { Animation } from '../../../graphics/runetek7/animation/Animation';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityVarDomain } from '../../../game/runetek5/config/vartype/EntityVarDomain';
import { ArrayQueue } from '../../../datastructure/ArrayQueue';
import { mat3 } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { PointLightList } from '../../../graphics/runetek7/lighting/PointLightList';
import { PointLightConstants } from '../../../graphics/runetek7/lighting/PointLightConstants';
import { AnimatedModel } from '../../../game/runetek5/animation/AnimatedModel';
import { FacingController } from '../../../game/runetek5/scene/entities/components/FacingController';
import { EffectAnimConstants } from '../../../game/runetek5/config/effectanimtype/EffectAnimConstants';
import { SequenceConstants } from '../../../game/runetek5/animation/SequenceConstants';
import { Capsule } from '../../../math/primitives/Capsule';
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { Packet, type PacketLong } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { AlphaMode } from '../../../graphics/runetek7/constants/AlphaMode';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { AngleUtils } from '../../../math/AngleUtils';
import { LinkMapConstants } from '../../../game/runetek5/scene/LinkMapConstants';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import type { Client } from '../../../../Client';
import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { BASType } from '../../../game/runetek5/config/bastype/BASType';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import type { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import type { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import type { LinkMap } from '../../../game/runetek5/scene/LinkMap';
import type { World } from '../../../game/runetek5/scene/World';
import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { HeadIconSprite } from '../../draw/HardCodedSprites';
import type { SpotAnimation } from './SpotAnimation';

export interface PathingEntityOptions {
    node: GraphNode;
    parent: GraphNode | null;
    world: World | null;
    client: typeof Client;
    entityType: number;
    level: number;
    slotID: number;
}

export interface EntityUpdate {
    member7922?: Packet;
    member7924?: Packet;
    appearanceBuffer?: Packet;
    member10038?: Packet;
    member10039?: Packet;
    member10040?: Packet;
    member10041?: string;
    member10042?: number;
    member10043?: Packet;
    member7919?: number;
    member10037?: number;
    member4259: AnimationDependencies;
}

export type EntityVariableValue = number | string | PacketLong | CoordFine;

type RouteStep = { fine: CoordFine; member7687: number | undefined };
type SpotEffect = SpotAnimation;

const NO_DRAW_PRIORITY = -1;
const k = 5;
const a = new Float32Array([0, 1, 0]);
const coordGrid = new CoordGrid();
const coordFine = new CoordFine();
const g = vec3.create();
const h = vec3.create();
const c = quat4.create();
// The player and NPC subclasses supply different animation and visibility hooks.
export interface PathingEntity {
    npcType?: NPCType | null;
    isChatFiltered?(): boolean;
    member7714?(): boolean;
    member4329(): void;
}

export abstract class PathingEntity extends Entity {
    abstract getVarDomainType(): VarDomainType;
    get member7667(): number {
        return NO_DRAW_PRIORITY;
    }

    readonly slotID: number;
    readonly client: typeof Client;

    private readonly interfaceList: InterfaceList;

    name?: string;

    private unfilteredName?: string;
    private namePrefix?: string;
    private nameSuffix?: string;

    private readonly varDomain: EntityVarDomain;

    private lastUpdateCycle: number;

    tileUnit: number;

    private fadeStartTime: number;
    private fadeDuration: number;

    protected readonly member7635: Float32Array;

    private readonly updateQueue: ArrayQueue<Packet & { state?: EntityUpdate }>;
    private readonly routeCapacity: number;

    private routeLength: number;

    private readonly route: RouteStep[];
    private readonly forceMoveStart: number[];

    private forceMoveStartCycle: number;

    private readonly forceMoveEnd: number[];

    private forceMoveEndCycle: number;
    private forceMoveAngle: number;

    private readonly normalMatrix: Float32Array;

    private terrainTransform?: Float32Array;

    private readonly adjustedTransform: Float32Array;

    private hasAdjustedTransform: boolean;

    private readonly terrainMatrix: Float32Array;
    private readonly hitmarks: HitmarksAndHeadbars;

    private chatLine?: EntityChatLine;
    private drawPriority: number;
    private hiddenByPriority: boolean;
    private skipPriorityCheck: boolean;
    private needsLightUpdate: boolean;

    readonly lightSources: PointLightList;

    protected basTypeId: number;

    private basType: BASType | null;
    private sequenceIds: Int32Array | null;
    private animationDependencies?: AnimationDependencies;
    private stepsAtAnimationStart: number;
    private movementDelay: number;

    protected readonly animatedModel: AnimatedModel;

    private animationBlender: AnimationBlender | null;

    private readonly facing: FacingController;
    private readonly spotEffects: (SpotEffect | undefined)[];

    private needsRoofUpdate: boolean;
    private overheadInterface: InterfaceDefinition | null;

    member4179: boolean;
    turnspeed: number;

    private requestedInterfaceId?: number;
    private loadedInterfaceId?: number;

    constructor(options: PathingEntityOptions) {
        super();
        this.initEntity(options.node, options.parent, options.world, options.entityType, options.level);
        this.client = options.client;
        this.interfaceList = this.client.interfaceManager.getInterfaceList();
        this.slotID = options.slotID;
        this.name = undefined;
        this.unfilteredName = undefined;
        this.namePrefix = undefined;
        this.nameSuffix = undefined;
        this.varDomain = new EntityVarDomain(this);
        this.lastUpdateCycle = 0;
        this.tileUnit = 1;
        this.fadeStartTime = 0;
        this.fadeDuration = 0;
        this.member7635 = new Float32Array(4);
        this.updateQueue = new ArrayQueue<Packet & { state?: EntityUpdate }>(false);
        this.routeCapacity = 10;
        this.routeLength = 0;
        this.route = new Array();
        this.forceMoveStart = [0, 0, 0];
        this.forceMoveStartCycle = -1;
        this.forceMoveEnd = [0, 0, 0];
        this.forceMoveEndCycle = -1;
        this.forceMoveAngle = 0;
        this.normalMatrix = mat3.create();
        this.terrainTransform = undefined;
        this.adjustedTransform = mat4.create();
        this.hasAdjustedTransform = false;
        this.terrainMatrix = mat4.create();
        this.hitmarks = new HitmarksAndHeadbars(this.client);
        this.chatLine = undefined;
        this.drawPriority = NO_DRAW_PRIORITY;
        this.hiddenByPriority = false;
        this.skipPriorityCheck = false;
        this.needsLightUpdate = true;
        this.lightSources = new PointLightList(undefined, PointLightConstants.MAX_MODEL_POINTLIGHTS);
        this.basTypeId = -1;
        this.basType = null;
        this.sequenceIds = null;
        this.animationDependencies = undefined;
        this.stepsAtAnimationStart = 0;
        this.movementDelay = 0;
        this.animatedModel = new AnimatedModel(
            this.client.configProvider,
            this.client.assetBuilder,
            undefined,
            undefined,
            this.member4274,
            this,
            undefined
        );
        this.animationBlender = null;
        this.facing = new FacingController(this.client);
        this.spotEffects = new Array(EffectAnimConstants.member7152);
        this.setTurnSpeed(SequenceConstants.member2824 * SequenceConstants.member2825);
        this.member4067(
            new Capsule({
                empty: true
            })
        );
        this.member7662(new CoordFine(0, 0, 0, 0));
        this.needsRoofUpdate = true;
        this.overheadInterface = null;
        this.member4179 = false;
    }

    getClient() {
        return this.client;
    }

    getSlotID() {
        return this.slotID;
    }

    getParentLayer$0(): number | undefined {
        return undefined;
    }

    getBodyModelRT7(): ModelRT7 | null | undefined {
        return null;
    }

    getBodyModel(): Model | null | undefined {
        return null;
    }

    getHeadModelRT7(): ModelRT7 | null | undefined {
        return null;
    }

    getHeadModel(): Model | null | undefined {
        return null;
    }

    member7431(_animation: AnimationWrapper | null): void {}

    member7432() {}

    member7669(_packet: Packet, _state?: EntityUpdate): EntityUpdate | undefined {
        return undefined;
    }

    getDisplayName(_flag?: boolean) {
        return this.name;
    }

    setDisplayName(m: string) {
        this.name = m;
    }

    getUnfilteredName() {
        return this.unfilteredName;
    }

    setUnfilteredName(m: string) {
        this.unfilteredName = m;
    }

    setNamePrefix(m: string | undefined) {
        this.namePrefix = m;
    }

    setNameSuffix(m: string | undefined) {
        this.nameSuffix = m;
    }

    member7674(m: boolean) {
        let n = '';
        if (this.namePrefix !== undefined) {
            n = this.namePrefix;
        }
        if (m) {
            n += this.name;
        } else {
            n += this.unfilteredName;
        }
        if (this.nameSuffix !== undefined) {
            n += this.nameSuffix;
        }
        return n;
    }

    getVarDomain() {
        return this.varDomain;
    }

    getLastUpdateCycle() {
        return this.lastUpdateCycle;
    }

    setLastUpdateCycle(m: number) {
        this.lastUpdateCycle = m;
    }

    member7679() {
        this.member7635[3] = 1;
    }

    member7680(m: number) {
        this.member7635[3] = -1;
        this.fadeStartTime = Date.now();
        this.fadeDuration = m;
    }

    isPlayerGroupMember() {
        return PlayerGroupMembershipStatus.NO;
    }

    isFriendChatMember() {
        return false;
    }

    setSkipPriorityCheck(skipPriorityCheck: boolean) {
        this.skipPriorityCheck = skipPriorityCheck;
    }

    getSkipPriorityCheck() {
        return this.skipPriorityCheck;
    }

    member7685(q: Packet, o: number) {
        if (o === 0) {
            return;
        }
        const pos = q.getPos();
        let r = undefined;
        let n = 0;
        if (this.updateQueue.getLength() === 0) {
            r = this.member7669(q, undefined);
            n = q.getPos() - pos;
        }
        if (r !== undefined || this.updateQueue.getLength() !== 0) {
            const m = Object.assign(new Packet(undefined, q.getData().slice(pos, pos + o)), { state: r });
            m.setPos(n);
            this.updateQueue.enqueue(m);
            q.setPos(pos + o);
        }
    }

    member7686(m: number): RouteStep {
        return this.route[m];
    }

    member7662(n: CoordFine, o?: number) {
        if (this.routeLength < this.routeCapacity) {
            this.routeLength++;
        } else {
            for (let m = 0; m < this.routeLength - 1; m++) {
                this.route[m] = this.route[m + 1];
            }
        }
        this.route[this.routeLength - 1] = {
            fine: new CoordFine(n),
            member7687: o
        };
        this.member4340();
    }

    member7688() {
        this.route.splice(0, 1);
        this.routeLength--;
        if (this.stepsAtAnimationStart > 0) {
            this.stepsAtAnimationStart--;
        }
    }

    setTurnSpeed(turnspeed: number) {
        this.turnspeed = turnspeed;
        this.facing.setTurnSpeed(turnspeed);
    }

    setForcedMovement(n: number, r: number, m: number, q: number, t: number, s: number, u: number) {
        const gameCycle = this.client.gameStateManager.getGameCycle();
        this.forceMoveStart[0] = n * MapConstants.FINE_PER_TILE;
        this.forceMoveStart[2] = r * MapConstants.FINE_PER_TILE;
        this.forceMoveEnd[0] = m * MapConstants.FINE_PER_TILE;
        this.forceMoveEnd[2] = q * MapConstants.FINE_PER_TILE;
        this.forceMoveStartCycle = t + gameCycle;
        this.forceMoveEndCycle = s + gameCycle;
        this.forceMoveAngle = u;
        let position: Float32Array<ArrayBuffer>;
        if (this.routeLength === 0) {
            this.getPosition(g);
            position = g;
        } else {
            position = this.route[this.route.length - 1].fine.position;
            this.route.splice(0, this.route.length - 1);
            this.routeLength = 1;
        }
        this.forceMoveStart[0] += position[0];
        this.forceMoveStart[2] += position[2];
        this.forceMoveEnd[0] += position[0];
        this.forceMoveEnd[2] += position[2];
        this.stepsAtAnimationStart = 0;
    }

    member4274(
        x: number,
        n: number,
        r: number,
        q: number,
        y: number,
        _animation: AnimationWrapper,
        _animationData: Animation,
        _playback: SequencePlayback,
        u: number
    ) {
        if (y <= 0) {
            if (this.client === undefined) {
                return;
            }
            const userDetails = this.client.getUserDetails();
            const player: PathingEntity | undefined = userDetails.getPlayer();
            if (player !== this) {
                return;
            }
        }
        const s = SoundSystem.createSound(
            SoundType.member3757,
            x,
            n,
            q != -1 ? (r * q) / 100 : r,
            SubBussType.NPC_ANIMATION_SUB,
            this,
            y > 0 ? SoundShape.member3889 : SoundShape.member3893,
            {
                member3985: 0,
                maxDistance: y
            },
            this.getNode().getWorldTranslation(),
            this.getLevel(),
            u
        );
        if (s !== undefined) {
            s.start();
            this.member4099(s);
        }
    }

    getHitmarksAndHeadbars() {
        return this.hitmarks;
    }

    getAnimatedModel() {
        return this.animatedModel;
    }

    getChatLine(): EntityChatLine | undefined {
        if (this.isChatFiltered === undefined || !this.isChatFiltered()) {
            return this.chatLine;
        }
    }

    setChatLine(line: EntityChatLine | undefined): void {
        this.chatLine = line;
    }

    getDrawPriority() {
        return this.drawPriority;
    }

    setDrawPriority(drawPriority: number) {
        this.drawPriority = drawPriority;
    }

    member7697() {
        return NO_DRAW_PRIORITY;
    }

    getHiddenByPriority() {
        return this.hiddenByPriority;
    }

    setHiddenByPriority(hiddenByPriority: boolean) {
        this.hiddenByPriority = hiddenByPriority;
    }

    getHeadIcons(): (HeadIconSprite | null | undefined)[] | null | undefined {
        return null;
    }

    setBasTypeId(basTypeId: number) {
        this.basTypeId = basTypeId;
        this.basType = null;
    }

    getBasTypeId() {
        return this.basTypeId;
    }

    getBasType() {
        return this.basType;
    }

    facePlayer(m: number | undefined) {
        this.facing.facePlayer(m);
    }

    faceNpc(m: number) {
        this.facing.faceNpc(m);
    }

    faceCoordinate(n: number, m: number) {
        this.facing.faceCoordinate(n, m);
    }

    setForcedAngle(m: number) {
        this.facing.setForcedAngle(m);
    }

    setPendingAngle(m: number) {
        this.facing.setPendingAngle(m);
    }

    member7575() {
        return this.facing.member7575();
    }

    member7704(m: number) {
        return this.spotEffects[m];
    }

    member7705(m: SpotEffect | undefined, n: number) {
        if (n < 0 || n >= EffectAnimConstants.member7152) {
            throw new Error('1756 ' + n);
        }
        this.spotEffects[n] = m;
    }

    member7706() {
        this.basType = null;
        this.animationDependencies = undefined;
        this.animatedModel.member4329();
    }

    member7707(n: number) {
        for (let m = 0; m < this.spotEffects.length; m++) {
            if (this.spotEffects[m] !== undefined) {
                this.spotEffects[m].build(n, this.stepsAtAnimationStart);
                if (this.spotEffects[m].member1999()) {
                    this.spotEffects[m].destroy();
                    this.spotEffects[m] = undefined;
                }
            }
        }
    }

    member7708() {
        let m = this.updateQueue.peek();
        while (m !== undefined) {
            m.state = this.member7669(m, m.state);
            if (m.state === undefined) {
                this.updateQueue.dequeue();
                m = this.updateQueue.peek();
            } else {
                break;
            }
        }
    }

    build() {
        const gameCycle = this.client.gameStateManager.getGameCycle();
        this.drawPriority = NO_DRAW_PRIORITY;
        if (this.member4075()) {
            this.drawPriority = this.member7697();
        }
        const u = this.getBodyModelRT7();
        const r = this.getBodyModel();
        if (u === undefined) {
            return true;
        }
        if (u === null) {
            return false;
        }
        const q = this.animatedModel.member4318();
        const o = q !== null && q.isLoaded();
        if (o) {
            this.member7431(q);
        }
        const t = this.animatedModel.member4319();
        if (this.basType === null && this.getBasTypeId() !== -1) {
            this.basType = this.client.configProvider.getConfigType(Js5ConfigGroup.BASTYPE.groupId, this.getBasTypeId());
            if (this.basType === null) {
                return false;
            }
            this.member7709();
        }
        const n = this.animatedModel.build(gameCycle, this.client.rt7Core, u, r);
        const m = this.animatedModel.member4318() !== null || this.animatedModel.member4320();
        if (!m) {
            this.member7432();
        } else {
            this.member7431(t);
        }
        this.member7707(gameCycle);
        if (this.chatLine !== undefined && Date.now() > this.chatLine.getExpiryTime()) {
            this.chatLine = undefined;
        }
        if (!n) {
            return false;
        }
        return true;
    }

    destroy() {
        this.member4094();
        this.member4329();
        this.animatedModel.destroy();
        this.animationBlender = null;
        for (let m = 0; m < this.spotEffects.length; m++) {
            if (this.spotEffects[m] !== undefined) {
                this.spotEffects[m].destroy();
                this.spotEffects[m] = undefined;
            }
        }
        this.getNode().removeFromParent();
    }

    member7709() {
        const m = this.animatedModel.member4314();
        if (this.basType !== null && this.basType.member7711() !== -1 && (m === null || m.getSeq() !== this.basType.member7711())) {
            this.animatedModel.member4328(this.basType.member7711(), true);
        }
        if (this.basType !== null && this.basType.member7711() === -1) {
            this.animatedModel.member4300 = null;
        }
    }

    member7712(m: number) {
        return this.forceMoveStartCycle > m || this.forceMoveEndCycle > m;
    }

    member7713(q: number | null | undefined, C: Float32Array, z: Float32Array, m: Float32Array, B: number) {
        if (q !== null && (q === undefined || this.member4074(q))) {
            const o = this.animatedModel.member4326();
            if (o === null || o === undefined || (this.member7714 !== undefined && this.member7714() === true)) {
                this.member4076(false);
                return;
            }
            if (this.getWorld().isWorldMap3DView()) {
                this.member4076(false);
                return;
            }
            if (o.member2106() === 0) {
                this.member4076(false);
                return;
            }
            if (this.terrainTransform !== undefined) {
                mat4.multiply(C, this.terrainTransform, this.adjustedTransform);
                this.hasAdjustedTransform = true;
            } else {
                this.hasAdjustedTransform = false;
            }
            const v = this.hasAdjustedTransform ? this.adjustedTransform : C;
            mat4.member334(v, this.normalMatrix);
            this.animationBlender = this.member7715() ? this.animatedModel.member4334(B, this.stepsAtAnimationStart) : null;
            if (this.animatedModel.member4318() === null && !this.animatedModel.member4320() && !this.member7712(B)) {
                this.sequenceIds = null;
                this.animationDependencies = undefined;
            }
            this.animatedModel.member4337(v);
            const x = this.member4066();
            if (x !== undefined) {
                const A = this.getWorld().getViewportSize();
                const u = this.getNode().getWorldBoundingBox().testVisibility(m, z, A.width, A.height, x);
                this.member4069(u);
                if (u) {
                    this.getWorld().registerPickableEntity(this);
                }
            }
            if (this.member7635[3] < 0) {
                this.member7635[3] = Math.min(0, -(1 - (Date.now() - this.fadeStartTime) / this.fadeDuration));
            }
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        if (this.needsLightUpdate) {
            this.member7716(B);
        }
        if (this.needsRoofUpdate) {
            this.member7717();
        }
        if (q !== undefined) {
            if (this.drawPriority === NO_DRAW_PRIORITY || this.hiddenByPriority) {
                this.member4078(false);
                return;
            }
            const effectState = EffectManager.getEffectState();
            const t = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
            if (t) {
                const effect = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
                let r = effect.member971;
                if (this.client !== undefined) {
                    const userDetails = this.client.getUserDetails();
                    const player: PathingEntity | undefined = userDetails.getPlayer();
                    if (player === this) {
                        r = effect.member969;
                    }
                }
                if (effect.member972() < r) {
                    this.member4078(false);
                    return;
                }
            }
            this.member4078(true);
        }
    }

    member4073() {
        let m = 0;
        if (this.animatedModel !== null) {
            if (this.animatedModel.isModifiesAlpha()) {
                this.member4072(DrawableSortFlags.member4143);
                return;
            }
            if (this.animatedModel.getParticleSystem() !== null) {
                m |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
        }
        if (this.member7635[3] < 0) {
            this.member4072(DrawableSortFlags.member4143);
            return;
        }
        const n = this.animatedModel.member4326();
        if (n !== null && n !== undefined) {
            if (n.member2121()) {
                m |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (n.member2122()) {
                m |= DrawableSortFlags.FLAG_OPAQUE;
            }
            this.member4072(m);
        }
    }

    gatherDrawCommands(m: DrawableQueueManager, r: ViewTransforms, x: Float32Array, v: number, u?: number) {
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const q = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const s = this.lightSources.getCount() > 0 && !q && effect.isEnabled();
        if (s) {
            effect.member990(this.lightSources);
        }
        let n = undefined;
        if (this.member7635[3] < 0) {
            n = this.member7635;
        }
        this.animatedModel
            .member4326()
            .gatherDrawCommands(
                m,
                v,
                r,
                this.hasAdjustedTransform ? this.adjustedTransform : x,
                this.normalMatrix,
                this.animationBlender,
                false,
                u,
                n
            );
        m.setDrawGathering(RenderPassType.member96, false);
        if (!q && (u === undefined || u === AlphaMode.BLENDED)) {
            this.animatedModel.member4339(m, r);
        }
        m.decreaseDrawCount(RenderPassType.member96);
        if (s) {
            effect.member991();
        }
    }

    mainDraw(q: ViewTransforms, x: Float32Array, v: number, u?: number) {
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const o = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const s = this.lightSources.getCount() > 0 && !o && effect.isEnabled();
        if (s) {
            effect.member990(this.lightSources);
        }
        const t = this.animatedModel.member4326();
        let m = undefined;
        if (this.member7635[3] < 0) {
            m = this.member7635;
        }
        t.member1630(v, q, this.hasAdjustedTransform ? this.adjustedTransform : x, this.normalMatrix, this.animationBlender, false, u, m);
        if (!o && !effectState.isActive(EffectId.member96) && (u === undefined || u === AlphaMode.BLENDED)) {
            this.animatedModel.member4338(q);
        }
        if (s) {
            effect.member991();
        }
    }

    getSize() {
        return this.tileUnit;
    }

    member7718(tileUnit: number) {
        const o = tileUnit - this.tileUnit;
        if (o !== 0) {
            const node = this.getNode();
            node.getTranslation(g);
            g[0] += (o * MapConstants.FINE_PER_TILE) / 2;
            g[2] += (o * MapConstants.FINE_PER_TILE) / 2;
            node.setPosition(g);
            this.tileUnit = tileUnit;
            this.needsRoofUpdate = true;
        }
    }

    member7719(m: CoordGrid, o?: boolean) {
        this.getNode().getTranslation(g);
        let n = 0;
        if (!o) {
            n = this.tileUnit / 2;
        }
        m.level = this.getLevel();
        m.x = Math.floor(g[0] / MapConstants.FINE_PER_TILE - n);
        m.z = Math.floor(g[2] / MapConstants.FINE_PER_TILE - n);
    }

    member7720(m: CoordGrid) {
        if (this.routeLength < 1) {
            this.member7719(m, false);
        } else {
            const o = this.tileUnit / 2;
            const n = this.member7686(this.routeLength - 1);
            m.level = n.fine.level;
            m.x = Math.floor(n.fine.position[0] / MapConstants.FINE_PER_TILE - o);
            m.z = Math.floor(n.fine.position[2] / MapConstants.FINE_PER_TILE - o);
        }
    }

    member7721(m: CoordFine) {
        m.level = this.getLevel();
        this.getNode().getTranslation(m.position);
    }

    member7722(n: CoordFine) {
        if (this.routeLength < 1) {
            this.member7721(n);
        } else {
            const m = this.member7686(this.routeLength - 1);
            n.set(m.fine);
        }
    }

    member7723() {
        if (this.routeLength < 1) {
            return MoveSpeed.member6110;
        } else {
            const m = this.member7686(this.routeLength - 1);
            return m.member7687;
        }
    }

    member7724(m: Float32Array) {
        this.getNode().getTranslation(m);
        m[1] += 512 * 2;
    }

    member3400() {
        let x: number;

        const activeWorld = this.client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return false;
        }
        const node = this.getNode();
        if (!node.hasParent()) {
            const sceneRootNode = activeWorld.getSceneRootNode();
            sceneRootNode.addChild(node);
            this.setParent(sceneRootNode);
            this.setWorld(activeWorld);
            if (this.slotID === this.client.getUserDetails().getSlotID() && this.client.getUserDetails().member7726()) {
                this.client.mainLogicManager.member7727(this.client.gameStateManager.getGraphicsDefaults().useClientCamera);
                this.client.getUserDetails().member7729(false);
            }
        }
        const gameCycle = this.client.gameStateManager.getGameCycle();
        if (this.member7712(gameCycle)) {
            if (this.sequenceIds !== null && !this.animatedModel.member4320()) {
                this.animatedModel.setAnimation(this.sequenceIds[0], 0, this.animationDependencies);
            }
            if (this.animatedModel.member4320()) {
                this.forceMoveStartCycle++;
                this.forceMoveEndCycle++;
                this.movementDelay++;
                return false;
            }
        }
        if (this.forceMoveStartCycle > gameCycle) {
            this.member7730(gameCycle);
            return true;
        }
        if (this.forceMoveEndCycle > gameCycle) {
            this.member7731(gameCycle);
            return true;
        }
        let s = MoveSpeed.member6110;
        const q = g;
        if (this.routeLength > 0) {
            const y = this.animatedModel.member4318();
            if (y !== null && !y.member4280(this.stepsAtAnimationStart)) {
                this.movementDelay++;
                return false;
            }
            for (let u = 0; u < this.spotEffects.length; u++) {
                if (this.spotEffects[u] !== undefined && !this.spotEffects[u].member4280(this.stepsAtAnimationStart)) {
                    this.movementDelay++;
                    return false;
                }
            }
            const A = h;
            node.getTranslation(q);
            const t = this.member7686(0);
            const position = t.fine.position;
            vec3.subtract(position, q, A);
            s = t.member7687;
            if (
                t.fine.level !== this.getLevel() ||
                Math.abs(A[0]) > MapConstants.FINE_PER_TILE * 2 ||
                Math.abs(A[2]) > MapConstants.FINE_PER_TILE * 2
            ) {
                const B = this.member7686(this.routeLength - 1);
                this.member7732(B.fine, true);
                this.member7688();
                return true;
            }
            x = AngleUtils.member4432(A[0], A[2]);
            if (A[0] !== 0 || A[2] !== 0) {
                this.setPendingAngle(x);
            }
            let m = MapConstants.FINE_PER_TILE / 32;
            const C = false;
            let v = true;
            if (this.npcType !== undefined && this.npcType !== null) {
                v = this.npcType.walkSmoothing;
            }
            if (v) {
                if (!C) {
                    if (this.routeLength > 3) {
                        m = MapConstants.FINE_PER_TILE / 16;
                    } else if (this.routeLength > 2) {
                        m = MapConstants.FINE_PER_TILE / 32 + MapConstants.FINE_PER_TILE / 64;
                    }
                }
            } else if (!C) {
                if (this.routeLength > 2) {
                    m = MapConstants.FINE_PER_TILE / 16;
                } else if (this.routeLength > 1) {
                    m = MapConstants.FINE_PER_TILE / 32 + MapConstants.FINE_PER_TILE / 64;
                }
            }
            if (s === MoveSpeed.member6111) {
                m /= 2;
            } else if (s === MoveSpeed.member6113) {
                m *= 2;
            }
            if (this.movementDelay > 0) {
                m = MapConstants.FINE_PER_TILE / 16;
                this.movementDelay--;
            }
            if (A[0] > 0) {
                q[0] += m;
                if (q[0] > position[0]) {
                    q[0] = position[0];
                }
            } else if (A[0] < 0) {
                q[0] -= m;
                if (q[0] < position[0]) {
                    q[0] = position[0];
                }
            }
            if (A[2] > 0) {
                q[2] += m;
                if (q[2] > position[2]) {
                    q[2] = position[2];
                }
            } else if (A[2] < 0) {
                q[2] -= m;
                if (q[2] < position[2]) {
                    q[2] = position[2];
                }
            }
            node.setPosition(q);
            if (q[0] === position[0] && q[2] === position[2]) {
                this.member7688();
            }
            this.needsLightUpdate = true;
            this.needsRoofUpdate = true;
        } else {
            this.movementDelay = 0;
        }
        if (this.basType !== null) {
            this.member7734(s, x);
        }
        if (this.sequenceIds !== null && !this.animatedModel.member4320()) {
            if (this.animatedModel.setAnimation(this.sequenceIds[MoveSpeed.member6116(s)], 0, this.animationDependencies) !== null) {
                this.stepsAtAnimationStart = this.routeLength;
            }
        }
        node.setPositionY(this.member4088(0, 0, true) + k);
        if (this.member4048 === false) {
            return true;
        }
        this.member7735();
        return true;
    }

    member7736() {
        if (this.basType !== null) {
            if (this.basType.getOffsetX() !== 0 || this.basType.getOffsetY() !== 0) {
                this.member7739(this.basType.getOffsetX(), this.basType.getOffsetY(), this.basType.member7740(), this.basType.member7741());
                return;
            }
        }
        this.terrainTransform = undefined;
        this.member4179 = false;
    }

    member7739(u: number, s: number, q: number, o: number) {
        const m = Math.PI * 2;
        let K: number, I: number, J: number, H: number;
        this.terrainTransform = undefined;
        const z = u / 2;
        const r = s / 2;
        g[0] = g[1] = 0;
        g[2] = 1;
        quat4.multiplyVec3(this.getNode().getRotationQuat(c), g);
        const G = Math.atan2(g[0], g[2]);
        const C = Math.sin(G);
        const F = Math.cos(G);
        K = -z;
        I = -r;
        J = I * C + K * F;
        H = I * F - K * C;
        const x = this.member4087(J, H, true);
        K = z;
        I = -r;
        J = I * C + K * F;
        H = I * F - K * C;
        const B = this.member4087(J, H, true);
        K = -z;
        I = r;
        J = I * C + K * F;
        H = I * F - K * C;
        const E = this.member4087(J, H, true);
        K = z;
        I = r;
        J = I * C + K * F;
        H = I * F - K * C;
        const n = this.member4087(J, H, true);
        const D = x > B ? x : B;
        const N = E > n ? E : n;
        const A = B > n ? B : n;
        const O = x > E ? x : E;
        if (s !== 0) {
            let y = Math.atan2(D - N, s) % m;
            if (y !== 0) {
                if (q !== 0) {
                    if (y > Math.PI) {
                        const M = m - q;
                        if (y < M) {
                            y = M;
                        }
                    } else if (y > q) {
                        y = q;
                    }
                }
                this.terrainTransform = mat4.identity(this.terrainMatrix);
                mat4.rotateX(this.terrainTransform, y);
            }
        }
        if (u !== 0) {
            let v = -Math.atan2(O - A, u) % m;
            if (v !== 0) {
                if (o !== 0) {
                    if (v > Math.PI) {
                        const L = m - o;
                        if (v < L) {
                            v = L;
                        }
                    } else if (v > o) {
                        v = o;
                    }
                }
                if (this.terrainTransform === undefined) {
                    this.terrainTransform = mat4.identity(this.terrainMatrix);
                }
                mat4.rotateZ(this.terrainTransform, v);
            }
        }
        let t = x + n;
        if (B + E > t) {
            t = B + E;
        }
        if (t !== 0) {
            g[0] = g[2] = 0;
            g[1] = t / 2;
            if (this.terrainTransform === undefined) {
                this.terrainTransform = mat4.identity(this.terrainMatrix);
            }
            mat4.translate(this.terrainTransform, g);
        }
    }

    member7730(o: number) {
        const n = this.forceMoveStartCycle - o;
        this.getPosition(g);
        g[0] += (this.forceMoveStart[0] - g[0]) / n;
        g[2] += (this.forceMoveStart[2] - g[2]) / n;
        const node = this.getNode();
        node.setPosition(g);
        node.setPositionY(this.member4088(0, 0, true) + k);
        this.movementDelay = 0;
        this.setPendingAngle(this.forceMoveAngle);
        this.member7735();
    }

    member7731(q: number) {
        const m = this.forceMoveEndCycle - this.forceMoveStartCycle;
        const o = q - this.forceMoveStartCycle;
        g[0] = (this.forceMoveStart[0] * (m - o) + this.forceMoveEnd[0] * o) / m;
        g[2] = (this.forceMoveStart[2] * (m - o) + this.forceMoveEnd[2] * o) / m;
        const node = this.getNode();
        node.setPosition(g);
        node.setPositionY(this.member4088(0, 0, true) + k);
        this.movementDelay = 0;
        this.setPendingAngle(this.forceMoveAngle);
        this.member7735();
    }

    member7734(n: number, u: number) {
        let q;
        let m;
        let t;

        if (n === MoveSpeed.member6110) {
            if (!this.facing.member1999()) {
                if (this.facing.member7577()) {
                    const readyAnimL = this.basType.getReadyAnimL();
                    if (readyAnimL !== -1) {
                        this.animatedModel.member4328(readyAnimL);
                        return;
                    }
                } else {
                    const readyAnimR = this.basType.getReadyAnimR();
                    if (readyAnimR !== -1) {
                        this.animatedModel.member4328(readyAnimR);
                        return;
                    }
                }
            }
            const x = this.animatedModel.member4314();
            if (x === null || !x.member4264()) {
                this.member7709();
                return;
            }
        } else {
            let o: number;
            let A: number;
            let s: number;
            g[0] = 0;
            g[1] = 0;
            g[2] = -1;
            this.getNode().getRotationQuat(c);
            quat4.multiplyVec3(c, g);
            o = AngleUtils.member4432(g[0], g[2]);
            g[0] = 0;
            g[1] = 0;
            g[2] = -1;
            this.facing.member7574(c);
            quat4.multiplyVec3(c, g);
            A = AngleUtils.member4432(g[0], g[2]);
            s = AngleUtils.member4433(A - o);
            if (this.facing.member7616() && s <= Math.PI / 4 && s >= -Math.PI / 4) {
                const y = AngleUtils.member4433(u - o);
                q = this.basType.getWalkAnim;
                let z = this.basType.getWalkAnimB;
                m = this.basType.getWalkAnimL;
                t = this.basType.getWalkAnimR;
                if (n === MoveSpeed.member6113 && this.basType.getRunAnim() !== -1) {
                    q = this.basType.getRunAnim;
                    z = this.basType.getRunAnimB;
                    m = this.basType.getRunAnimL;
                    t = this.basType.getRunAnimR;
                } else if (n === MoveSpeed.member6111 && this.basType.getCrawlAnim() !== -1) {
                    q = this.basType.getCrawlAnim;
                    z = this.basType.getCrawlAnimB;
                    m = this.basType.getCrawlAnimL;
                    t = this.basType.getCrawlAnimR;
                }
                if (y >= Math.PI / 4 && y <= (3 * Math.PI) / 4 && t.call(this.basType) !== -1) {
                    this.animatedModel.member4328(t.call(this.basType));
                } else if (y <= -Math.PI / 4 && y >= (-3 * Math.PI) / 4 && m.call(this.basType) !== -1) {
                    this.animatedModel.member4328(m.call(this.basType));
                } else if (y > (3 * Math.PI) / 4 || (y < (-3 * Math.PI) / 4 && z.call(this.basType) !== -1)) {
                    this.animatedModel.member4328(z.call(this.basType));
                } else {
                    this.animatedModel.member4328(q.call(this.basType));
                }
                return;
            }
            if (!this.facing.member1999()) {
                q = this.basType.getWalkAnim;
                m = this.basType.member7756;
                t = this.basType.member7757;
                if (n === MoveSpeed.member6113 && this.basType.getRunAnim() !== -1) {
                    q = this.basType.getRunAnim;
                    m = this.basType.member7758;
                    t = this.basType.member7759;
                } else if (n === MoveSpeed.member6111 && this.basType.getCrawlAnim() !== -1) {
                    q = this.basType.getCrawlAnim;
                    m = this.basType.member7760;
                    t = this.basType.member7761;
                }
                if (this.facing.member7577() && m.call(this.basType) !== -1) {
                    this.animatedModel.member4328(m.call(this.basType));
                } else if (!this.facing.member7577() && t.call(this.basType) !== -1) {
                    this.animatedModel.member4328(t.call(this.basType));
                } else {
                    this.animatedModel.member4328(q.call(this.basType));
                }
                return;
            }
            if (n === MoveSpeed.member6113 && this.basType.getRunAnim() !== -1) {
                this.animatedModel.member4328(this.basType.getRunAnim());
            } else if (n === MoveSpeed.member6111 && this.basType.getCrawlAnim() !== -1) {
                this.animatedModel.member4328(this.basType.getCrawlAnim());
            } else {
                this.animatedModel.member4328(this.basType.getWalkAnim());
            }
        }
    }

    member7716(r: number) {
        const activeWorld = this.client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            this.getNode().getTranslation(coordFine.position);
            coordFine.level = this.getLevel();
            const recents = this.lightSources.getRecents();
            const n = activeWorld.collectPointLights(coordFine, recents, false);
            if (n === -1) {
                return;
            }
            this.lightSources.setCount(n);
            for (let m = 0; m < n; m++) {
                recents[m].update(r, false);
            }
            this.needsLightUpdate = false;
        }
    }

    member7717() {
        const activeWorld = this.client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return;
        }
        this.getNode().getTranslation(g);
        const m = findRoofLevel(
            activeWorld.getLinkMap(),
            this.getLevel(),
            Math.floor(g[0] / MapConstants.FINE_PER_TILE),
            Math.floor(g[2] / MapConstants.FINE_PER_TILE),
            this.tileUnit
        );
        if (m === null) {
            return;
        } else {
            this.setRoofRemovalLevel(m);
            this.needsRoofUpdate = false;
        }
    }

    member7732(q: CoordFine, n?: boolean) {
        if (!n) {
            const o = g;
            const m = h;
            this.node.getTranslation(o);
            vec3.subtract(q.position, o, m);
            if (
                q.level === this.getLevel() &&
                Math.abs(m[0]) < MapConstants.FINE_PER_TILE * 4 &&
                Math.abs(m[2]) < MapConstants.FINE_PER_TILE * 4
            ) {
                this.member7662(q, MoveSpeed.WALK);
                return;
            }
        }
        this.routeLength = 0;
        this.stepsAtAnimationStart = 0;
        this.movementDelay = 0;
        this.member7662(q, MoveSpeed.member6110);
        this.setLevel(q.level);
        this.getNode().setPosition(q.position);
        this.getNode().setPositionY(this.member4088(0, 0, true) + k);
    }

    member7762(m: number) {
        quat4.fromAngleAxis(a, m, c);
        this.getNode().setRotationQuat(c);
    }

    member7735() {
        const node = this.getNode();
        node.getRotationQuat(c);
        this.member7719(coordGrid, true);
        g[0] = coordGrid.x;
        g[1] = coordGrid.level;
        g[2] = coordGrid.z;
        this.getPosition(h);
        const n = this.routeLength > 0 && this.movementDelay === 0;
        node.setRotationQuat(this.facing.member7622(g, h, c, n));
    }

    getOverlayHeight() {
        return this.member7763();
    }

    member7763() {
        let overlayHeight = 0;
        if (this.basType !== null) {
            overlayHeight = this.basType.getOverlayHeight();
        }
        const o = this.animatedModel.member4326();
        if (o !== null && o !== undefined) {
            const aabb = o.getAABB();
            overlayHeight += aabb.getHeight();
        }
        return overlayHeight;
    }

    member7715() {
        return true;
    }

    applyNpcAnimations(n: ArrayLike<number>, o: number, m?: AnimationDependencies) {
        this.member7764(n, o, true, m);
    }

    applyPlayerAnimations(n: ArrayLike<number>, o: number, m: AnimationDependencies) {
        this.member7764(n, o, false, m);
    }

    member7764(m: ArrayLike<number>, o: number, x: boolean, animationDependencies?: AnimationDependencies) {
        if (this.sequenceIds !== null) {
            let u = true;
            for (let q = 0; q < MoveSpeed.COUNT; q++) {
                if (this.sequenceIds[q] !== m[q]) {
                    u = false;
                    break;
                }
            }
            if (u) {
                const t = this.animatedModel.member4318();
                if (t !== null && t.isLoaded()) {
                    const z = t.getSequenceType().getRestartMode();
                    if (z === AnimationConstants.member372) {
                        t.reset(this.client.gameStateManager.getGameCycle(), o);
                    }
                    if (z === AnimationConstants.member373) {
                        t.resetLoopCount();
                    }
                }
                return;
            }
        }
        let y = true;
        let n = this.sequenceIds === null;
        let r = null;
        let v = null;
        for (let q = 0; q < MoveSpeed.COUNT; q++) {
            if (m[q] !== -1) {
                y = false;
            }
            if (n) {
                continue;
            }
            r =
                this.sequenceIds !== null && this.sequenceIds[q] !== -1
                    ? this.client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, this.sequenceIds[q])
                    : null;
            v = m[q] !== -1 ? this.client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, m[q]) : null;
            if (r === null || v === null || r.getPriority() <= v.getPriority()) {
                n = true;
            }
        }
        if (y || n) {
            this.animatedModel.setDelay(o);
            if (x) {
                this.stepsAtAnimationStart = this.routeLength;
            }
            this.animatedModel.setAnimation(null);
            if (y) {
                this.sequenceIds = null;
                this.animationDependencies = undefined;
            } else {
                if (this.sequenceIds === null) {
                    this.sequenceIds = new Int32Array(MoveSpeed.COUNT);
                }
                for (let q = 0; q < MoveSpeed.COUNT; q++) {
                    this.sequenceIds[q] = m[q];
                }
                this.animationDependencies = animationDependencies;
            }
        }
    }

    member4340() {
        if (this.animatedModel.member4340()) {
            this.sequenceIds = null;
        }
        for (let m = 0; m < this.spotEffects.length; m++) {
            if (this.spotEffects[m] !== undefined && this.spotEffects[m].member4281()) {
                this.spotEffects[m].destroy();
                this.spotEffects[m] = undefined;
            }
        }
    }

    member7766(m: number | undefined) {
        if (this.requestedInterfaceId !== this.loadedInterfaceId) {
            this.member7767();
        }
        if (m === -1) {
            m = undefined;
        }
        this.requestedInterfaceId = m;
    }

    member7767() {
        if (this.loadedInterfaceId !== undefined) {
            this.client.interfaceManager.getInterfaceList().member7768(this.loadedInterfaceId);
            this.overheadInterface = null;
            this.loadedInterfaceId = undefined;
        }
    }

    member7769() {
        if (this.requestedInterfaceId === undefined) {
            return false;
        }
        if (this.loadedInterfaceId === this.requestedInterfaceId) {
            return true;
        }
        this.overheadInterface = this.interfaceList.getInterface(this.requestedInterfaceId, true, this.client.interfaceManager.requestInterfaceScript);
        if (this.overheadInterface === null) {
            return false;
        }
        this.loadedInterfaceId = this.requestedInterfaceId;
        this.client.scriptRunner.runInterfaceOnLoad(this.loadedInterfaceId);
        return true;
    }

    getOverheadInterface() {
        return this.overheadInterface;
    }

    getLoadedInterfaceId() {
        return this.loadedInterfaceId;
    }
}

function findRoofLevel(links: LinkMap, level: number, tileX: number, tileZ: number, size: number): number | null | undefined {
    for (let o = level - 1; o >= 0; o--) {
        for (let t = tileX; t < tileX + size; t++) {
            for (let n = tileZ; n < tileZ + size; n++) {
                const tileLink = links.getTileLink(o, t, n);
                if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                    return o;
                } else if (tileLink === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
}
