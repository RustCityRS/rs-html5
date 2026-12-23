// 858 f.eit, bootstrap.bgj (module 177)
import type { AnimBase } from '../../runetek5/AnimBase';
import type { AnimFrame } from '../../runetek5/AnimFrame';
import type { Model } from '../../runetek5/model/Model';
import type { Skeleton } from './Skeleton';
import type { Joint } from './Joint';
import type { Packet } from '../../../bytepacking/Packet';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { mat4 } from '../../../glMatrix/mat4';
import { AnimationConstants } from './AnimationConstants';
import { AnimTransformType } from '../../runetek5/AnimTransformType';

const transformedVertex = vec3.create();
const vertexPosition = vec3.create();
const rotationScratch = quat4.create();
const axisScratch = quat4.create();
const axisX = [1, 0, 0];
const axisY = [0, 1, 0];
const axisZ = [0, 0, 1];
const origin = vec3.create();
const inverseOrigin = vec3.create();
const transform = mat4.identity();
const components = vec3.create();
const LEGACY_FRAME = 0;
const JOINT_FRAME = 1;
const defaultTranslation = new Float32Array([0, 0, 0]);
const defaultRotation = quat4.create();
quat4.calculateW(defaultRotation);
const defaultScale = new Float32Array([1, 1, 1]);
const identity = AnimationConstants.member364;
const TRANSLATE_X = 1 << 0;
const TRANSLATE_Y = 1 << 1;
const TRANSLATE_Z = 1 << 2;
const ROTATE_X = 1 << 3;
const ROTATE_Y = 1 << 4;
const ROTATE_Z = 1 << 5;
const SCALE_X = 1 << 6;
const SCALE_Y = 1 << 7;
const SCALE_Z = 1 << 8;
interface JointPose {
    member1978: number;
    member1977: Float32Array;
    member1988: Float32Array;
    member1980: Float32Array;
    member1974: Float32Array;
    member1975: Float32Array;
    member1976: Float32Array;
    member1979?: Float32Array;
    member1981?: Float32Array;
}
export type BoneMap = ArrayLike<number> & { member1904?: Int32Array };
export interface StoredFrame {
    member1957: Float32Array<ArrayBuffer> | JointPose[] | null;
    member1958: Float32Array<ArrayBuffer> | null;
    member1959: Float32Array<ArrayBuffer> | null;
    modifiesAlpha: boolean;
    member1960: Uint8Array<ArrayBuffer> | null;
    member1961: Uint8Array<ArrayBuffer> | null;
    member1962: Uint8Array<ArrayBuffer> | null;
    member1955?: number;
    member1956: number;
}

export class AnimationFrameRT7 {
    member1957: Float32Array<ArrayBuffer> | JointPose[] | null = null;
    member1958: Float32Array<ArrayBuffer> | null = null;
    member1959: Float32Array<ArrayBuffer> | null = null;
    modifiesAlpha: boolean = false;
    member1960: Uint8Array<ArrayBuffer> | null = null;
    member1961: Uint8Array<ArrayBuffer> | null = null;
    member1962: Uint8Array<ArrayBuffer> | null = null;
    member1955?: number;
    member1956: number;

    readonly member1963: boolean;

    constructor(frame?: AnimFrame, end?: number, model?: Model, packet?: Packet, skeleton?: Skeleton, data?: StoredFrame) {
        if (frame !== undefined && end !== undefined && model !== undefined) {
            this.buildLegacyFrame(frame, end, model);
        } else if (packet !== undefined && skeleton !== undefined) {
            this.decodeJoints(packet, skeleton);
        } else if (data !== undefined) {
            this.member1955 = data.member1955;
            this.member1956 = data.member1956;
            this.member1957 = data.member1957;
            this.member1958 = data.member1958;
            this.member1959 = data.member1959;
            this.modifiesAlpha = data.modifiesAlpha;
            this.member1960 = data.member1960;
            this.member1961 = data.member1961;
            this.member1962 = data.member1962;
        } else {
            throw new Error('1346 ');
        }
        this.member1963 = true;
        if (this.member1960 !== undefined && this.member1960 !== null) {
            for (let index = 0; index < this.member1960.length; ++index) {
                if (this.member1960[index] !== 0) {
                    this.member1963 = false;
                    break;
                }
            }
        }
    }

    member1964() {
        return this.member1963;
    }

    member1965() {
        return this.member1956;
    }

    member1733() {
        if (this.member1957 === null) {
            return AnimationConstants.boneMatrixBuffer;
        } else {
            return this.member1957;
        }
    }

    member1734() {
        if (this.member1958 === null) {
            return AnimationConstants.member380;
        } else {
            return this.member1958;
        }
    }

    member1966() {
        if (this.member1959 === null) {
            return AnimationConstants.member381;
        } else {
            return this.member1959;
        }
    }

    isModifiesAlpha() {
        return this.modifiesAlpha;
    }

    member1967() {
        if (this.member1960 === null) {
            return AnimationConstants.member382;
        } else {
            return this.member1960;
        }
    }

    member1968() {
        if (this.member1961 === null) {
            return AnimationConstants.member383;
        } else {
            return this.member1961;
        }
    }

    member1969() {
        if (this.member1962 === null) {
            return AnimationConstants.member384;
        } else {
            return this.member1962;
        }
    }

    serialize(transfer: ArrayBuffer[]): StoredFrame {
        if (this.member1957 !== null && !Array.isArray(this.member1957)) {
            transfer.push(this.member1957.buffer);
        }
        if (this.member1958 !== null) {
            transfer.push(this.member1958.buffer);
        }
        if (this.member1959 !== null) {
            transfer.push(this.member1959.buffer);
        }
        if (this.member1960 !== null) {
            transfer.push(this.member1960.buffer);
        }
        if (this.member1961 !== null) {
            transfer.push(this.member1961.buffer);
        }
        if (this.member1962 !== null) {
            transfer.push(this.member1962.buffer);
        }
        return {
            member1956: this.member1956,
            member1957: this.member1957,
            member1958: this.member1958,
            member1959: this.member1959,
            modifiesAlpha: this.modifiesAlpha,
            member1960: this.member1960,
            member1961: this.member1961,
            member1962: this.member1962
        };
    }

    member1970(bones: BoneMap | null, bone: number, dest: Float32Array, weights?: Float32Array) {
        let weight = 1;
        if (this.member1955 === JOINT_FRAME) {
            this.interpolateJoints(undefined, 0);
            if (bones !== null) {
                for (let component = 0; component < 12; component++) {
                    dest[component] = AnimationConstants.boneMatrixBuffer[component];
                }
            }
        } else if (bones !== null) {
            for (let component = 0; component < 12; component++) {
                dest[component] = AnimationConstants.boneMatrixBuffer[component];
            }
            for (let index = 0; index < bones.length; index++) {
                if (bones[index] === undefined) {
                    continue;
                }
                let transforms = this.packedTransforms();
                if (transforms === null || index * 12 >= transforms.length) {
                    transforms = AnimationConstants.boneMatrixBuffer;
                }
                const offset = bones[index] * 12;
                if (weights !== undefined) {
                    weight = weights[index];
                }
                for (let component = 0; component < 12; component++) {
                    dest[offset + component] = dest[offset + component] * (1 - weight) + transforms[index * 12 + component] * weight;
                }
            }
        } else {
            let transforms = this.packedTransforms();
            if (transforms === null || bone * 12 >= transforms.length) {
                transforms = AnimationConstants.boneMatrixBuffer;
            }
            if (weights !== undefined) {
                weight = weights[bone];
            }
            for (let component = 0; component < 12; component++) {
                dest[component] = dest[component] * (1 - weight) + transforms[bone * 12 + component] * weight;
            }
        }
        return dest;
    }

    member1971(next: AnimationFrameRT7, amount: number, bones: BoneMap | null, bone: number, dest: Float32Array, weights?: Float32Array) {
        if (this.member1955 === JOINT_FRAME) {
            this.interpolateJoints(next, amount);
            if (bones !== null) {
                for (let component = 0; component < 12; component++) {
                    dest[component] = AnimationConstants.boneMatrixBuffer[component];
                }
            }
        } else if (bones !== null) {
            if (weights !== undefined) {
                this.member1972(next, amount, bones, dest, weights);
            } else {
                this.member1973(next, amount, bones, dest);
            }
        } else {
            let weight = 1;
            let transforms = this.packedTransforms();
            let flags = this.member1960;
            if (transforms === null || bone * 12 >= transforms.length) {
                transforms = AnimationConstants.boneMatrixBuffer;
                flags = AnimationConstants.member382;
            }
            let nextTransforms = next.packedTransforms();
            let nextFlags = next.member1967();
            if (nextTransforms === null || bone * 12 >= nextTransforms.length) {
                nextTransforms = AnimationConstants.boneMatrixBuffer;
                nextFlags = AnimationConstants.member382;
            }
            if (weights !== undefined) {
                weight = weights[bone];
            }
            if (
                (flags !== null && (flags[bone] & AnimationConstants.member376) !== 0) ||
                (nextFlags !== null && (nextFlags[bone] & AnimationConstants.member375) !== 0)
            ) {
                for (let component = 0; component < 12; component++) {
                    dest[component] = dest[component] * (1 - weight) + transforms[bone * 12 + component] * weight;
                }
            } else {
                for (let component = 0; component < 12; component++) {
                    dest[component] =
                        dest[component] * (1 - weight) +
                        (transforms[bone * 12 + component] +
                            (nextTransforms[bone * 12 + component] - transforms[bone * 12 + component]) * amount) *
                            weight;
                }
            }
        }
        return dest;
    }

    member1973(next: AnimationFrameRT7, amount: number, bones: BoneMap, dest: Float32Array) {
        const count = bones.length;
        let transforms = this.packedTransforms();
        let flags = this.member1960;
        const canTween = this.member1964() && next.member1964();
        if (transforms === null) {
            transforms = AnimationConstants.boneMatrixBuffer;
        }
        if (flags === null) {
            flags = AnimationConstants.member382;
        }
        const boneCount = transforms.length / 12;
        let nextTransforms = next.packedTransforms();
        let nextFlags = next.member1967();
        if (nextTransforms === null) {
            nextTransforms = AnimationConstants.boneMatrixBuffer;
        }
        if (nextFlags === null) {
            nextFlags = AnimationConstants.member382;
        }
        const nextCount = nextTransforms.length / 12;
        if (count < boneCount && count < nextCount && canTween && bones.member1904 !== undefined) {
            const pairCount = (bones.member1904.length / 2) | 0;
            for (let index = 0; index < pairCount; index++) {
                const sourceOffset = bones.member1904[index * 2 + 0] * 12;
                const destOffset = bones.member1904[index * 2 + 1] * 12;
                for (let component = 0; component < 12; component++) {
                    const value = transforms[sourceOffset + component];
                    dest[destOffset + component] = value + (nextTransforms[sourceOffset + component] - value) * amount;
                }
            }
        } else {
            for (let bone = 0; bone < count; bone++) {
                if (bones[bone] === undefined) {
                    continue;
                }
                if (bone >= boneCount) {
                    transforms = AnimationConstants.boneMatrixBuffer;
                    flags = AnimationConstants.member382;
                }
                if (bone >= nextCount) {
                    nextTransforms = AnimationConstants.boneMatrixBuffer;
                    nextFlags = AnimationConstants.member382;
                }
                const destOffset = bones[bone] * 12;
                const sourceOffset = bone * 12;
                if ((flags[bone] & AnimationConstants.member376) !== 0 || (nextFlags[bone] & AnimationConstants.member375) !== 0) {
                    for (let component = 0; component < 12; component++) {
                        dest[destOffset + component] = transforms[sourceOffset + component];
                    }
                } else {
                    for (let component = 0; component < 12; component++) {
                        const value = transforms[sourceOffset + component];
                        dest[destOffset + component] = value + (nextTransforms[sourceOffset + component] - value) * amount;
                    }
                }
            }
        }
    }

    member1972(next: AnimationFrameRT7, amount: number, bones: BoneMap, dest: Float32Array, weights: Float32Array) {
        const count = bones.length;
        let transforms = this.packedTransforms();
        let flags = this.member1960;
        if (transforms === null) {
            transforms = AnimationConstants.boneMatrixBuffer;
        }
        if (flags === null) {
            flags = AnimationConstants.member382;
        }
        const boneCount = transforms.length / 12;
        let nextTransforms = next.packedTransforms();
        let nextFlags = next.member1967();
        if (nextTransforms === null) {
            nextTransforms = AnimationConstants.boneMatrixBuffer;
        }
        if (nextFlags === null) {
            nextFlags = AnimationConstants.member382;
        }
        const nextCount = nextTransforms.length / 12;
        for (let bone = 0; bone < count; bone++) {
            if (bones[bone] === undefined) {
                continue;
            }
            if (bone >= boneCount) {
                transforms = AnimationConstants.boneMatrixBuffer;
                flags = AnimationConstants.member382;
            }
            if (bone >= nextCount) {
                nextTransforms = AnimationConstants.boneMatrixBuffer;
                nextFlags = AnimationConstants.member382;
            }
            const destOffset = bones[bone] * 12;
            const weight = weights[bone];
            const inverseWeight = 1 - weight;
            const sourceOffset = bone * 12;
            if ((flags[bone] & AnimationConstants.member376) !== 0 || (nextFlags[bone] & AnimationConstants.member375) !== 0) {
                for (let component = 0; component < 12; component++) {
                    dest[destOffset + component] =
                        dest[destOffset + component] * inverseWeight + transforms[sourceOffset + component] * weight;
                }
            } else {
                for (let component = 0; component < 12; component++) {
                    const value = transforms[sourceOffset + component];
                    dest[destOffset + component] =
                        dest[destOffset + component] * inverseWeight +
                        (value + (nextTransforms[sourceOffset + component] - value) * amount) * weight;
                }
            }
        }
    }

    private packedTransforms(): Float32Array<ArrayBuffer> | null {
        const transforms = this.member1957;
        if (Array.isArray(transforms)) {
            throw new Error('1347 ');
        }
        return transforms;
    }

    private interpolateJoints(next: AnimationFrameRT7 | undefined, amount: number) {
        const pose = this.member1957;
        if (!Array.isArray(pose)) {
            throw new Error('1347 ');
        }
        let nextPose: JointPose[] | undefined;
        if (next !== undefined) {
            if (!Array.isArray(next.member1957)) {
                throw new Error('1347 ');
            }
            nextPose = next.member1957;
        }
        for (let index = 0; index < pose.length; index++) {
            const translation = pose[index].member1974;
            let nextTranslation = translation;
            if (nextPose !== undefined) {
                nextTranslation = nextPose[index].member1974;
            }
            const position = new Float32Array(3);
            vec3.lerp(translation, nextTranslation, amount, position);
            const rotation = pose[index].member1975;
            let nextRotation = rotation;
            if (nextPose !== undefined) {
                nextRotation = nextPose[index].member1975;
            }
            const dot = quat4.dot(rotation, nextRotation);
            let endRotation: Float32Array<ArrayBuffer> | Float32Array;
            if (dot < 0) {
                endRotation = quat4.create();
                quat4.negate(nextRotation, endRotation);
            } else {
                endRotation = nextRotation;
            }
            const orientation = quat4.create();
            quat4.slerp(rotation, endRotation, amount, orientation);
            const scale = pose[index].member1976;
            let nextScale = scale;
            if (nextPose !== undefined) {
                nextScale = nextPose[index].member1976;
            }
            const interpolatedScale = new Float32Array(3);
            vec3.lerp(scale, nextScale, amount, interpolatedScale);
            const local = mat4.identity();
            mat4.fromRotationTranslation(orientation, position, local);
            mat4.multiply(pose[index].member1977, local, local);
            const parent = pose[index].member1978;
            let parentWorld: Float32Array | Float32Array<ArrayBuffer> | undefined;
            if (parent !== -1) {
                const parentJoint = pose[parent];
                parentWorld = parentJoint.member1979;
                if (parentWorld === undefined) {
                    throw new Error('1347 ');
                }
            } else {
                parentWorld = mat4.identity();
            }
            const world = mat4.identity();
            mat4.multiply(parentWorld, local, world);
            pose[index].member1979 = world;
            const skin = mat4.identity();
            mat4.multiply(world, pose[index].member1980, skin);
            pose[index].member1981 = skin;
        }
    }

    private decodeJoints(packet: Packet, skeleton: Skeleton) {
        this.member1955 = JOINT_FRAME;
        this.member1957 = new Array(skeleton.getJointCount());
        skeleton.member1983();
        this.member1956 = packet.gSmart1or2();
        const count = packet.gSmart1or2();
        let nextJoint = -1;
        if (count > 0) {
            nextJoint = packet.gSmart1or2();
        }
        let decoded = 0;
        for (let joint = 0; joint < this.member1957.length; joint++) {
            if (joint === nextJoint) {
                this.decodeJoint(skeleton, joint, packet);
                decoded++;
                if (decoded < count) {
                    nextJoint = packet.gSmart1or2();
                } else {
                    nextJoint = -1;
                }
            } else {
                this.useBindPose(skeleton, joint);
            }
        }
    }

    private decodeJoint(skeleton: Skeleton, index: number, packet: Packet) {
        const flags = packet.gSmart1or2();
        const translation = new Float32Array(3);
        const angles = new Float32Array(3);
        const scale = new Float32Array(3);
        scale[0] = scale[1] = scale[2] = 1;
        if ((flags & TRANSLATE_X) !== 0) {
            translation[0] = packet.gSmart1or2s();
        }
        if ((flags & TRANSLATE_Y) !== 0) {
            translation[1] = packet.gSmart1or2s();
        }
        if ((flags & TRANSLATE_Z) !== 0) {
            translation[2] = packet.gSmart1or2s();
        }
        if ((flags & ROTATE_X) !== 0) {
            angles[0] = packet.gSmart1or2s() / (16383 / (Math.PI * 2));
        }
        if ((flags & ROTATE_Y) !== 0) {
            angles[1] = packet.gSmart1or2s() / (16383 / (Math.PI * 2));
        }
        if ((flags & ROTATE_Z) !== 0) {
            angles[2] = packet.gSmart1or2s() / (16383 / (Math.PI * 2));
        }
        if ((flags & SCALE_X) !== 0) {
            scale[0] = packet.gSmart1or2s() / 4095;
        }
        if ((flags & SCALE_Y) !== 0) {
            scale[1] = packet.gSmart1or2s() / 4095;
        }
        if ((flags & SCALE_Z) !== 0) {
            scale[2] = packet.gSmart1or2s() / 4095;
        }
        const joint = skeleton.member1984(index);
        const rotation = quat4.create();
        quat4.fromAngleAxis(axisX, angles[0], rotation);
        quat4.fromAngleAxis(axisY, angles[1], rotationScratch);
        quat4.fromAngleAxis(axisZ, angles[2], axisScratch);
        quat4.multiply(rotation, rotationScratch);
        quat4.multiply(rotation, axisScratch);
        quat4.normalize(rotation);
        if (Array.isArray(this.member1957)) {
            this.member1957[index] = createJointPose(joint, translation, rotation, scale);
        }
    }

    private useBindPose(skeleton: Skeleton, index: number) {
        const joint = skeleton.member1984(index);
        if (Array.isArray(this.member1957)) {
            this.member1957[index] = createJointPose(joint, defaultTranslation, defaultRotation, defaultScale);
        }
    }

    private buildLegacyFrame(frame: AnimFrame, end: number, model: Model) {
        this.member1955 = LEGACY_FRAME;
        this.member1956 = end;
        if (frame === undefined) {
            return;
        }
        const base = frame.getBase();
        const transformCount = frame.getTransformCount();
        let maxBone = -1,
            maxFaceLabel = -1,
            maxBillboardLabel = -1;
        const limits = {
            member1989: 0,
            member1831: 0,
            member1990: 0
        };
        for (let index = 0; index < transformCount; index++) {
            const transformIndex = frame.getTransformIndex(index);
            const parentOrigin = frame.getTransformParentOrigin(index);
            const type = base.getTransformType(transformIndex);
            includeLabels(base, transformIndex, type, limits);
            if (parentOrigin !== -1) {
                includeLabels(base, parentOrigin, AnimTransformType.ORIGIN, limits);
            }
        }
        maxBone = limits.member1989;
        maxFaceLabel = limits.member1831;
        maxBillboardLabel = limits.member1990;
        if (maxBone >= 0) {
            this.member1957 = new Float32Array(12 * (maxBone + 1));
            for (let label = 0; label <= maxBone; label++) {
                this.member1957[label * 12] = 1;
                this.member1957[label * 12 + 4] = 1;
                this.member1957[label * 12 + 8] = 1;
            }
        }
        if (maxFaceLabel >= 0) {
            this.member1958 = new Float32Array(4 * (maxFaceLabel + 1));
        }
        if (maxBillboardLabel >= 0) {
            this.member1959 = new Float32Array(AnimationConstants.member366 * (maxBillboardLabel + 1));
            for (let label = 0; label <= maxBillboardLabel; label++) {
                this.member1959[label * AnimationConstants.member366 + 2] = 1;
                this.member1959[label * AnimationConstants.member366 + 3] = 1;
            }
        }
        const matrices = this.packedTransforms();
        vec3.identity(origin);
        vec3.identity(inverseOrigin);
        mat4.identity(transform);
        vec3.identity(components);
        for (let index = 0; index < transformCount; index++) {
            const transformIndex = frame.getTransformIndex(index);
            const parentOrigin = frame.getTransformParentOrigin(index);
            const type = base.getTransformType(transformIndex);
            const transformLabels = base.getTransformLabels(transformIndex);
            components[0] = frame.getTransformX(index);
            components[1] = frame.getTransformY(index);
            components[2] = frame.getTransformZ(index);
            const transformTweenFlags = frame.getTransformTweenFlags(index);
            let flags = 0;
            if ((transformTweenFlags & 1) === 1) {
                flags |= AnimationConstants.member375;
            }
            if ((transformTweenFlags & 2) === 2) {
                flags |= AnimationConstants.member376;
            }
            if (type === AnimTransformType.ORIGIN || parentOrigin !== -1) {
                let originIndex = transformIndex;
                if (parentOrigin !== -1) {
                    originIndex = parentOrigin;
                }
                const originLabels = base.getTransformLabels(originIndex);
                origin[0] = origin[1] = origin[2] = 0;
                let vertexCount = 0;
                if (originLabels !== undefined && model.hasVertexLabels() && matrices !== null) {
                    for (let slot = 0; slot < originLabels.length; slot++) {
                        const bone = originLabels[slot];
                        const vertices = model.getLabelVertices(bone);
                        if (vertices !== undefined) {
                            for (let vertex = 0; vertex < vertices.length; vertex++) {
                                mat4.member343(matrices, model.member1993(vertices[vertex], vertexPosition), transformedVertex, bone * 12);
                                origin[0] += transformedVertex[0];
                                origin[1] += transformedVertex[1];
                                origin[2] += transformedVertex[2];
                                vertexCount++;
                            }
                        }
                    }
                }
                if (vertexCount > 0) {
                    origin[0] /= vertexCount;
                    origin[1] /= vertexCount;
                    origin[2] /= vertexCount;
                }
                if (type === AnimTransformType.ORIGIN) {
                    vec3.add(origin, components);
                }
                vec3.negate(origin, inverseOrigin);
            }
            if (type !== AnimTransformType.ORIGIN) {
                if (type === AnimTransformType.ROTATE$0) {
                    components[0] = ((components[0] & 16383) / 16384) * (Math.PI * 2);
                    components[1] = ((components[1] & 16383) / 16384) * (Math.PI * 2);
                    components[2] = ((components[2] & 16383) / 16384) * (Math.PI * 2);
                } else if (type === AnimTransformType.SCALE || type === AnimTransformType.BILLBOARD_SCALE) {
                    vec3.scale(components, 1 / 128);
                }
                if (transformLabels !== undefined) {
                    for (let slot = 0; slot < transformLabels.length; slot++) {
                        const label = transformLabels[slot];
                        if (
                            type === AnimTransformType.TRANSLATE ||
                            type === AnimTransformType.ROTATE$0 ||
                            type === AnimTransformType.SCALE
                        ) {
                            if (this.member1960 === null) {
                                this.member1960 = new Uint8Array(maxBone + 1);
                            }
                            this.member1960[label] |= flags;
                        } else if (type === AnimTransformType.TRANSPARENCY || type === AnimTransformType.COLOUR) {
                            if (this.member1961 === null) {
                                this.member1961 = new Uint8Array(maxFaceLabel + 1);
                            }
                            this.member1961[label] |= flags;
                        } else if (
                            type === AnimTransformType.BILLBOARD_TRANSLATE ||
                            type === AnimTransformType.BILLBOARD_ROTATE ||
                            type === AnimTransformType.BILLBOARD_SCALE
                        ) {
                            if (this.member1962 === null) {
                                this.member1962 = new Uint8Array(maxBillboardLabel + 1);
                            }
                            this.member1962[label] |= flags;
                        }
                        if (type === AnimTransformType.TRANSLATE) {
                            mat4.translate(identity, components, transform);
                            mat4.member339(transform, matrices, matrices, label * 12);
                        } else if (type === AnimTransformType.ROTATE$0) {
                            quat4.fromAngleAxis(axisZ, components[2], rotationScratch);
                            quat4.fromAngleAxis(axisX, components[0], axisScratch);
                            quat4.multiply(axisScratch, rotationScratch, rotationScratch);
                            quat4.fromAngleAxis(axisY, components[1], axisScratch);
                            quat4.multiply(axisScratch, rotationScratch, rotationScratch);
                            mat4.translate(identity, inverseOrigin, transform);
                            mat4.member339(transform, matrices, matrices, label * 12);
                            mat4.fromRotationTranslation(rotationScratch, origin, transform);
                            mat4.member339(transform, matrices, matrices, label * 12);
                        } else if (type === AnimTransformType.SCALE) {
                            mat4.translate(identity, inverseOrigin, transform);
                            mat4.member339(transform, matrices, matrices, label * 12);
                            mat4.scale(identity, components, transform);
                            mat4.member339(transform, matrices, matrices, label * 12);
                            mat4.translate(identity, origin, transform);
                            mat4.member339(transform, matrices, matrices, label * 12);
                        } else if (type === AnimTransformType.TRANSPARENCY) {
                            this.member1958[label * 4 + 3] -= (components[0] * 8) / 255;
                            this.modifiesAlpha = true;
                        } else if (type === AnimTransformType.COLOUR) {
                            this.member1958[label * 4 + 0] += components[0];
                            this.member1958[label * 4 + 1] += components[1];
                            this.member1958[label * 4 + 2] += components[2];
                        } else if (type === AnimTransformType.BILLBOARD_TRANSLATE) {
                            this.member1959[label * AnimationConstants.member366 + 0] += components[0];
                            this.member1959[label * AnimationConstants.member366 + 1] += components[1];
                        } else if (type === AnimTransformType.BILLBOARD_ROTATE) {
                            this.member1959[label * AnimationConstants.member366 + 4] += components[0];
                        } else if (type === AnimTransformType.BILLBOARD_SCALE) {
                            this.member1959[label * AnimationConstants.member366 + 2] *= components[0];
                            this.member1959[label * AnimationConstants.member366 + 3] *= components[1];
                        }
                    }
                }
            }
        }
    }
}
function createJointPose(joint: Joint, translation: Float32Array, rotation: Float32Array, scale: Float32Array) {
    const parent = joint.getParent();
    let parentIndex = -1;
    if (parent !== undefined) {
        parentIndex = parent.member1722();
    }
    const bind = joint.member1986();
    const inverseBind = mat4.identity();
    mat4.inverse(bind, inverseBind);
    return {
        member1978: parentIndex,
        member1977: joint.getBind(),
        member1988: bind,
        member1980: inverseBind,
        member1974: translation,
        member1975: rotation,
        member1976: scale
    };
}
function includeLabels(
    base: AnimBase,
    index: number,
    type: number,
    limits: { member1989: number; member1831: number; member1990: number }
) {
    const transformLabels = base.getTransformLabels(index);
    if (transformLabels !== undefined) {
        for (let slot = 0; slot < transformLabels.length; slot++) {
            const label = transformLabels[slot];
            if (
                type === AnimTransformType.TRANSLATE ||
                type === AnimTransformType.ROTATE$0 ||
                type === AnimTransformType.SCALE ||
                type === AnimTransformType.ORIGIN
            ) {
                if (label > limits.member1989) {
                    limits.member1989 = label;
                }
            } else if (type === AnimTransformType.TRANSPARENCY || type === AnimTransformType.COLOUR) {
                if (label > limits.member1831) {
                    limits.member1831 = label;
                }
            } else if (
                type === AnimTransformType.BILLBOARD_TRANSLATE ||
                type === AnimTransformType.BILLBOARD_ROTATE ||
                type === AnimTransformType.BILLBOARD_SCALE
            ) {
                if (label > limits.member1990) {
                    limits.member1990 = label;
                }
            }
        }
    }
}
