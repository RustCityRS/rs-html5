// 858 bootstrap.yi (module 644)
import { client } from '../ScriptContext';
import { quat4 } from '../../../glMatrix/quat4';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CameraState } from '../../../game/runetek5/camera/CameraState';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { AngleUtils } from '../../../math/AngleUtils';
import { MapConstants } from '../../../constants/MapConstants';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { CameraMovement } from '../../../game/runetek5/camera/CameraMovement';
import { LookatMode } from '../../../game/runetek5/camera/LookatMode';
import { PositionMode } from '../../../game/runetek5/camera/PositionMode';
import { vec3 } from '../../../glMatrix/vec3';
import { IntersectionTests } from '../../../math/IntersectionTests';
import { ShakeMode } from '../../../game/runetek5/camera/effects/ShakeMode';
import { Shake } from '../../../game/runetek5/camera/effects/Shake';
import { ZTilt } from '../../../game/runetek5/camera/effects/ZTilt';
import { CameraEffectType } from '../../../game/runetek5/camera/effects/CameraEffectType';
import type { Entity } from '../../../game/runetek5/scene/Entity';
import type { ClientScriptState } from '../ClientScriptState';

const primary = new Float64Array(3);
const secondary = new Float64Array(3);
const difference = new Float64Array(3);
const ray = new Float64Array(3);
const rotation = quat4.create();
const forward = [0, 0, 1];
const INTERPOLATION_SCALE = 1000;

function setPositionEntity(state: ClientScriptState, entity: Entity): void {
    state.intStackPointer -= 7;
    const start = state.intStackPointer;
    const stack = state.intStack;
    client.mainLogicManager
        .getScriptedCamera()
        .setPositionEntity(
            entity,
            stack[start],
            stack[start + 1],
            stack[start + 2],
            stack[start + 3],
            stack[start + 4],
            stack[start + 5] === 1,
            stack[start + 6]
        );
}

function setLookatEntity(state: ClientScriptState, entity: Entity): void {
    state.intStackPointer -= 4;
    const start = state.intStackPointer;
    const stack = state.intStack;
    client.mainLogicManager
        .getScriptedCamera()
        .setLookatEntity(entity, stack[start], stack[start + 1], stack[start + 2], stack[start + 3] === 1);
}

function cam_modeisfollowplayer(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getActiveCamera().getCameraState() === CameraState.FOLLOW ? 1 : 0;
}

function cam_forceangle(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails()) {
        return true;
    }
    const camera = client.mainLogicManager.getFollowCamera();
    if (!camera.ready()) {
        return true;
    }
    state.intStackPointer -= 2;
    let yaw = state.intStack[state.intStackPointer + 1];
    let pitch = state.intStack[state.intStackPointer];
    if (camera.isPitchConstrained()) {
        pitch = Math.min(CameraHelpers.MAX_PITCH, Math.max(CameraHelpers.MIN_PITCH, pitch));
        yaw %= AngleUtils.member4431;
        if (yaw < 0) {
            yaw += AngleUtils.member4431;
        }
    }
    CameraHelpers.buildRotation(pitch, yaw, 0, rotation);
    camera.setRotationQuat(rotation, pitch, yaw);
}

function cam_setfollowheight(state: ClientScriptState): void {
    --state.intStackPointer;
}

function cam_getfollowheight(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = 0;
}

function cam_getangle_xa(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    client.mainLogicManager.getFollowCamera().getRotationQuat(rotation, primary);
    state.intStack[state.intStackPointer++] = primary[0];
}

function cam_getangle_ya(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    client.mainLogicManager.getFollowCamera().getRotationQuat(rotation, primary);
    state.intStack[state.intStackPointer++] = primary[1];
}

function cam_reset(): void {
    client.mainLogicManager.member7727(client.gameStateManager.getGraphicsDefaults().useClientCamera);
}

function cam2_legacycam_ready(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getFollowCamera().ready() ? 1 : 0;
}

function cam_moveto(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    state.intStackPointer -= 4;
    const coord = state.intStack[state.intStackPointer];
    let height = state.intStack[state.intStackPointer + 1] << MapConstants.TILE_BITS_SCALE;
    const speed = state.intStack[state.intStackPointer + 2];
    const acceleration = state.intStack[state.intStackPointer + 3];
    const worldX = ((coord >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const worldZ = (coord & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const ground = client.mainLogicManager.member8967(worldX, worldZ);
    if (ground === -1) {
        state.intStackPointer += 4;
        return true;
    }
    height += ground;
    const camera2 = client.mainLogicManager.member8951();
    client.mainLogicManager.getActiveCamera().getCameraPosition(primary);
    if (camera2) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.getFollowCamera().moveTo(worldX, worldZ, height, speed, acceleration, true, primary);
    if (camera2) {
        client.mainLogicManager.getActiveCamera().getLookatPosition(primary);
        client.mainLogicManager
            .getFollowCamera()
            .lookAt(primary[0], primary[2], primary[1], speed, CameraHelpers.INSTANT_ACCELERATION, true, primary);
    }
}

function cam_lookat(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    state.intStackPointer -= 4;
    const coord = state.intStack[state.intStackPointer];
    let height = state.intStack[state.intStackPointer + 1] << MapConstants.TILE_BITS_SCALE;
    const speed = state.intStack[state.intStackPointer + 2];
    const acceleration = state.intStack[state.intStackPointer + 3];
    const worldX = ((coord >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const worldZ = (coord & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const ground = client.mainLogicManager.member8967(worldX, worldZ);
    if (ground === -1) {
        state.intStackPointer += 4;
        return true;
    }
    height += ground;
    const camera2 = client.mainLogicManager.member8951();
    client.mainLogicManager.getActiveCamera().getLookatPosition(primary);
    if (camera2) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.getFollowCamera().lookAt(worldX, worldZ, height, speed, acceleration, true, primary);
    if (camera2) {
        client.mainLogicManager.getActiveCamera().getCameraPosition(primary);
        client.mainLogicManager
            .getFollowCamera()
            .moveTo(primary[0], primary[2], primary[1], speed, CameraHelpers.INSTANT_ACCELERATION, true, primary);
    }
}

function cam_followcoord(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    const coord = state.intStack[--state.intStackPointer];
    const worldX = ((coord >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const worldZ = (coord & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const height = client.mainLogicManager.member8967(worldX, worldZ);
    if (height === -1) {
        state.intStackPointer++;
        return true;
    }
    const target = CameraHelpers.createCameraTarget(worldX, worldZ, height, client.sceneManager.getActiveWorld());
    if (client.gameStateManager.getGraphicsDefaults().useClientCamera) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.getFollowCamera().transitionToEntity(target, client.gameStateManager.getGameCycle());
}

function movecoord(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    let coord = state.intStack[state.intStackPointer];
    const deltaX = state.intStack[state.intStackPointer + 1];
    const deltaLevel = state.intStack[state.intStackPointer + 2];
    const deltaZ = state.intStack[state.intStackPointer + 3];
    coord += deltaX << 14;
    coord += deltaLevel << 28;
    coord += deltaZ;
    state.intStack[state.intStackPointer++] = coord;
}

function cam_smoothreset(): boolean | void {
    if (client.gameStateManager.getGraphicsDefaults().useClientCamera) {
        client.mainLogicManager.member8957();
    } else {
        if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
            return true;
        }
        const userDetails = client.getUserDetails();
        if (userDetails !== undefined) {
            client.mainLogicManager.getFollowCamera().transitionToFollow(userDetails.getPlayer(), client.gameStateManager.getGameCycle());
        }
    }
}

function cam_removeroof(state: ClientScriptState): void {
    const coord = state.intStack[--state.intStackPointer];
    client.mainLogicManager.member3930(coord !== -1);
}

function spline_new(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const id = state.intStack[state.intStackPointer];
    const length = state.intStack[state.intStackPointer + 1];
    client.mainLogicManager.member8956().member8944(id, length);
}

function spline_addpoint(state: ClientScriptState): void {
    state.intStackPointer -= 7;
    const id = state.intStack[state.intStackPointer];
    const index = state.intStack[state.intStackPointer + 1];
    const point = state.intStack[state.intStackPointer + 2];
    const height = state.intStack[state.intStackPointer + 3];
    const control = state.intStack[state.intStackPointer + 4];
    const controlHeight = state.intStack[state.intStackPointer + 5];
    const angle = AngleConversion.normaliseAngle(state.intStack[state.intStackPointer + 6]);
    primary[0] = ((point >> 14) & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    primary[1] = height << MapConstants.TILE_BITS_SCALE;
    primary[2] = (point & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    secondary[0] = ((control >> 14) & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    secondary[1] = controlHeight << MapConstants.TILE_BITS_SCALE;
    secondary[2] = (control & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    client.mainLogicManager.member8956().member8945(id, index, primary, secondary, angle);
}

function spline_length(state: ClientScriptState): void {
    const id = state.intStack[--state.intStackPointer];
    const length = client.mainLogicManager.member8956().member8946(id);
    state.intStack[state.intStackPointer++] = length;
}

function cam_movealong(state: ClientScriptState): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    state.intStackPointer -= 6;
    const splines = client.mainLogicManager.member8956();
    const positionId = state.intStack[state.intStackPointer];
    let positionSpline = splines.member8947(positionId);
    if (positionSpline === undefined) {
        throw new Error('1759 ');
    }
    const positionIndex = state.intStack[state.intStackPointer + 1];
    positionSpline = positionSpline.slice(positionIndex, positionIndex + 1);
    const start = state.intStack[state.intStackPointer + 2];
    const end = state.intStack[state.intStackPointer + 3];
    const startRate = start / splines.member8943;
    const endRate = end / splines.member8943;
    const lookatId = state.intStack[state.intStackPointer + 4];
    let lookatSpline = splines.member8947(lookatId);
    if (lookatSpline === undefined) {
        throw new Error('1760 ');
    }
    const lookatIndex = state.intStack[state.intStackPointer + 5];
    lookatSpline = lookatSpline.slice(lookatIndex, lookatIndex + 1);
    const lookatStartRate = start / splines.member8943;
    const lookatEndRate = end / splines.member8943;
    if (client.gameStateManager.getGraphicsDefaults().useClientCamera) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.getFollowCamera().startSpline(positionSpline, startRate, endRate, lookatSpline, lookatStartRate, lookatEndRate);
}

function cam_inc_x(): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    client.mainLogicManager.getFollowCamera().increasePitch();
}

function cam_dec_x(): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    client.mainLogicManager.getFollowCamera().decreasePitch();
}

function cam_inc_y(): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    client.mainLogicManager.getFollowCamera().decreaseYaw();
}

function cam_dec_y(): boolean | void {
    if (!client.getUserDetails() || !client.mainLogicManager.getFollowCamera().ready()) {
        return true;
    }
    client.mainLogicManager.getFollowCamera().increaseYaw();
}

function viewport_setfov(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    let low = state.intStack[state.intStackPointer];
    let high = state.intStack[state.intStackPointer + 1];
    low = (CameraHelpers.DEFAULT_VERTICAL_FOV * 256) / low;
    high = (CameraHelpers.DEFAULT_VERTICAL_FOV * 256) / high;
    client.mainLogicManager.getFollowCamera().setFovRange(low, high);
    client.mainLogicManager.getScriptedCamera().setFovRange(low, high);
}

function viewport_setzoom(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    client.mainLogicManager
        .getFollowCamera()
        .setZoomRange(state.intStack[state.intStackPointer], state.intStack[state.intStackPointer + 1]);
}

function viewport_clampfov(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    let minY = state.intStack[state.intStackPointer];
    if (minY <= 0) {
        minY = 0;
    } else {
        minY = (CameraHelpers.DEFAULT_VERTICAL_FOV * 256) / minY;
    }
    let maxY = state.intStack[state.intStackPointer + 1];
    if (maxY <= 0) {
        maxY = 0;
    } else {
        maxY = (CameraHelpers.DEFAULT_VERTICAL_FOV * 256) / maxY;
    }
    let minX = state.intStack[state.intStackPointer + 2];
    if (minX <= 0) {
        minX = 0;
    } else {
        minX = (CameraHelpers.DEFAULT_HORIZONTAL_FOV * 256 * CameraHelpers.REFERENCE_ASPECT) / minX;
    }
    let maxX = state.intStack[state.intStackPointer + 3];
    if (maxX <= 0) {
        maxX = 0;
    } else {
        maxX = (CameraHelpers.DEFAULT_HORIZONTAL_FOV * 256 * CameraHelpers.REFERENCE_ASPECT) / maxX;
    }
    client.mainLogicManager.getFollowCamera().setFovLimits(minY, maxY, minX, maxX);
    client.mainLogicManager.getScriptedCamera().setFovLimits(minY, maxY, minX, maxX);
}

function viewport_geteffectivesize(state: ClientScriptState): void {
    const viewport = client.interfaceManager.member7537();
    if (viewport !== undefined) {
        state.intStack[state.intStackPointer++] = viewport.getCurrentWidth();
        state.intStack[state.intStackPointer++] = viewport.getCurrentHeight();
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = -1;
    }
}

function viewport_getfov(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getFollowCamera().getLowFov();
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getFollowCamera().getHighFov();
}

function viewport_getzoom(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getFollowCamera().getLowZoom();
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getFollowCamera().getHighZoom();
}

function cam2_isenabled(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getActiveCamera().getCameraState() === CameraState.SCRIPTED ? 1 : 0;
}

function cam2_enable(state: ClientScriptState): void {
    const enabled = state.intStack[--state.intStackPointer] === 1;
    client.mainLogicManager.member8955(enabled);
}

function cam2_setlookatmode(state: ClientScriptState): void {
    const mode = state.intStack[--state.intStackPointer];
    client.mainLogicManager.getScriptedCamera().setLookatMode(mode, false);
}

function cam2_setpositionmode(state: ClientScriptState): void {
    const mode = state.intStack[--state.intStackPointer];
    client.mainLogicManager.getScriptedCamera().setPositionMode(mode, false);
}

function cam2_setlookatacceleration(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    let acceleration = state.intStack[state.intStackPointer];
    const interpolation = state.intStack[state.intStackPointer + 1];
    if (acceleration === -1) {
        acceleration = CameraMovement.INSTANT;
    }
    primary[0] = acceleration;
    primary[1] = acceleration;
    primary[2] = acceleration;
    client.mainLogicManager.getScriptedCamera().setLookatAcceleration(primary);
    client.mainLogicManager.getScriptedCamera().setLookatInterpolation(interpolation / INTERPOLATION_SCALE);
}

function cam2_setpositionacceleration(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    let acceleration = state.intStack[state.intStackPointer];
    const interpolation = state.intStack[state.intStackPointer + 1];
    if (acceleration === -1) {
        acceleration = CameraMovement.INSTANT;
    }
    primary[0] = acceleration;
    primary[1] = acceleration;
    primary[2] = acceleration;
    client.mainLogicManager.getScriptedCamera().setPositionAcceleration(primary);
    client.mainLogicManager.getScriptedCamera().setPositionInterpolation(interpolation / INTERPOLATION_SCALE);
}

function cam2_setlookatmaxspeed(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const speed = state.intStack[state.intStackPointer];
    primary[0] = speed;
    primary[1] = speed;
    primary[2] = speed;
    client.mainLogicManager.getScriptedCamera().setLookatMaxSpeed(primary);
}

function cam2_setpositionmaxspeed(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const speed = state.intStack[state.intStackPointer];
    primary[0] = speed;
    primary[1] = speed;
    primary[2] = speed;
    client.mainLogicManager.getScriptedCamera().setPositionMaxSpeed(primary);
}

function cam2_setlookatpoint_point(state: ClientScriptState): void {
    const point = state.popCoordFine();
    if (client.mainLogicManager.getScriptedCamera().getLookatMode() === LookatMode.POINT) {
        client.mainLogicManager.getScriptedCamera().setLookatPoint(point);
    }
}

function cam2_setfieldofview(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    let horizontal = 2 * state.intStack[state.intStackPointer],
        vertical = 2 * state.intStack[state.intStackPointer + 1];
    horizontal = AngleConversion.normaliseAngle(horizontal);
    vertical = AngleConversion.normaliseAngle(vertical);
    if (horizontal < 0) {
        horizontal += 2 * Math.PI;
    }
    if (vertical < 0) {
        vertical += 2 * Math.PI;
    }
    client.mainLogicManager.getScriptedCamera().setViewAngles(vertical, horizontal);
}

function cam2_setpositionpoint_point(state: ClientScriptState): void {
    const point = state.popCoordFine();
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.POINT) {
        client.mainLogicManager.getScriptedCamera().setPositionPoint(point);
    }
}

function cam2_getpositionpoint_point(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.POINT) {
        state.objectStack[state.objectStackPointer++] = client.mainLogicManager.getScriptedCamera().getPositionCoord();
    }
}

function cam2_setlookatspline_spline(): void {
    // This revision checks the spline mode without consuming operands.
    client.mainLogicManager.getScriptedCamera().getLookatMode();
}

function cam2_setpositionspline_spline(): void {
    // This revision checks the spline mode without consuming operands.
    client.mainLogicManager.getScriptedCamera().getPositionMode();
}

function cam2_getpositionentity_lookatangleoffsets(state: ClientScriptState): void {
    const height = state.intStack[--state.intStackPointer];
    if (
        client.mainLogicManager.getScriptedCamera().getLookatMode() === LookatMode.ENTITY &&
        client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.ENTITY
    ) {
        const anchor = primary;
        client.mainLogicManager.getScriptedCamera().getPositionAnchor(anchor);
        const origin = vec3.set(anchor, secondary);
        origin[1] += height;
        const target = difference;
        client.mainLogicManager.getScriptedCamera().getLookatPosition(target);
        const direction = ray;
        vec3.subtract(target, origin, direction);
        vec3.normalize(direction);
        client.mainLogicManager.getScriptedCamera().getPositionOffset(secondary);
        const radius = vec3.length(secondary);
        const intersections = IntersectionTests.intersectRaySphere(target, direction, anchor, radius);
        let point = undefined;
        if (intersections === undefined) {
            throw new Error('1761 ');
        } else if (intersections.far === undefined) {
            point = vec3.set(intersections.near, ray);
        } else if (
            vec3.length(vec3.subtract(target, intersections.near, ray)) < vec3.length(vec3.subtract(target, intersections.far, ray))
        ) {
            point = vec3.set(intersections.far, ray);
        } else {
            point = vec3.set(intersections.near, ray);
        }
        const yaw = Math.atan2(anchor[0] - point[0], anchor[2] - point[2]);
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(-yaw);
    } else {
        throw new Error('1762 ');
    }
}

function cam2_getpositionentity_lookatangle(state: ClientScriptState): void {
    if (
        client.mainLogicManager.getScriptedCamera().getLookatMode() === LookatMode.ENTITY &&
        client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.ENTITY
    ) {
        const position = primary;
        client.mainLogicManager.getScriptedCamera().getPositionAnchor(position);
        const target = secondary;
        client.mainLogicManager.getScriptedCamera().getLookatAnchor(secondary);
        vec3.subtract(position, target, difference);
        const yaw = Math.atan2(difference[0], difference[2]);
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(-yaw);
    } else {
        throw new Error('1763 ');
    }
}

function cam2_getpositionentity_lookatdistance(state: ClientScriptState): void {
    if (
        client.mainLogicManager.getScriptedCamera().getLookatMode() === LookatMode.ENTITY &&
        client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.ENTITY
    ) {
        const position = primary;
        client.mainLogicManager.getScriptedCamera().getPositionAnchor(primary);
        const target = secondary;
        client.mainLogicManager.getScriptedCamera().getLookatAnchor(secondary);
        vec3.subtract(position, target, difference);
        state.intStack[state.intStackPointer++] = vec3.length(difference);
    } else {
        throw new Error('1764 ');
    }
}

function cam2_getpositionentity_angleoffsets(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.ENTITY) {
        client.mainLogicManager.getScriptedCamera().getRotationQuat(rotation);
        quat4.multiplyVec3(rotation, forward, primary);
        const pitch = Math.PI / 2 - Math.acos(primary[1]);
        const yaw = Math.atan2(primary[0], primary[2]);
        const pitchUnits = AngleConversion.member4657(pitch);
        const yawUnits = AngleConversion.member4657(yaw);
        state.intStack[state.intStackPointer++] = pitchUnits;
        state.intStack[state.intStackPointer++] = yawUnits;
    } else {
        throw new Error('1765 ');
    }
}

function cam2_setpositionentity_player(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() !== PositionMode.ENTITY) {
        throw new Error('1766 ');
    }
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && userDetails.getPlayer() !== undefined) {
        setPositionEntity(state, userDetails.getPlayer());
    }
}

function cam2_setpositionentity_npc(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() !== PositionMode.ENTITY) {
        throw new Error('1767 ');
    }
    setPositionEntity(state, state.activeEntity);
}

function cam2_setlookatentity_player(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() !== PositionMode.ENTITY) {
        throw new Error('1768 ');
    }
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && userDetails.getPlayer() !== undefined) {
        setLookatEntity(state, userDetails.getPlayer());
    }
}

function cam2_setlookatentity_npc(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() !== PositionMode.ENTITY) {
        throw new Error('1769 ');
    }
    setLookatEntity(state, state.activeEntity);
}

function cam2_setlinearmovementmode(state: ClientScriptState): void {
    const mode = state.intStack[--state.intStackPointer];
    if (CameraMovement.isValidMode(mode)) {
        client.mainLogicManager.getScriptedCamera().setMovementMode(mode);
    }
}

function cam2_setlookatangularinterpolation(state: ClientScriptState): void {
    client.mainLogicManager.getScriptedCamera().setLookatInterpolation(state.intStack[--state.intStackPointer] / 1000);
}

function cam2_setpositionangularinterpolation(state: ClientScriptState): void {
    client.mainLogicManager.getScriptedCamera().setPositionInterpolation(state.intStack[--state.intStackPointer] / 1000);
}

function cam2_setspringproperties(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    const damping = state.intStack[state.intStackPointer + 3] / 1000;
    client.mainLogicManager.getScriptedCamera().setSpring([x, y, z], damping);
}

function cam2_setlookatspringproperties(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    const damping = state.intStack[state.intStackPointer + 3] / 1000;
    client.mainLogicManager.getScriptedCamera().setLookatSpring([x, y, z], damping);
}

function cam2_setpositionspringproperties(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    const damping = state.intStack[state.intStackPointer + 3] / 1000;
    client.mainLogicManager.getScriptedCamera().setPositionSpring([x, y, z], damping);
}

function cam2_setlookatacceleration_axis(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    const interpolation = state.intStack[state.intStackPointer + 3];
    const acceleration = [
        x === -1 ? CameraMovement.INSTANT : x,
        y === -1 ? CameraMovement.INSTANT : y,
        z === -1 ? CameraMovement.INSTANT : z
    ];
    client.mainLogicManager.getScriptedCamera().setLookatAcceleration(acceleration);
    client.mainLogicManager.getScriptedCamera().setLookatInterpolation(interpolation / 1000);
}

function cam2_setpositionacceleration_axis(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    const interpolation = state.intStack[state.intStackPointer + 3];
    const acceleration = [
        x === -1 ? CameraMovement.INSTANT : x,
        y === -1 ? CameraMovement.INSTANT : y,
        z === -1 ? CameraMovement.INSTANT : z
    ];
    client.mainLogicManager.getScriptedCamera().setPositionAcceleration(acceleration);
    client.mainLogicManager.getScriptedCamera().setPositionInterpolation(interpolation / 1000);
}

function cam2_setlookatmaxspeed_axis(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    client.mainLogicManager.getScriptedCamera().setLookatMaxSpeed([x, y, z]);
}

function cam2_setpositionmaxspeed_axis(state: ClientScriptState): void {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const z = state.intStack[state.intStackPointer + 2];
    client.mainLogicManager.getScriptedCamera().setPositionMaxSpeed([x, y, z]);
}

function cam2_getcontrolmode(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getScriptedCamera().isClientControlled() ? 1 : 0;
}

function cam2_getlookatmode(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getScriptedCamera().getLookatMode();
}

function cam2_getpositionmode(state: ClientScriptState): void {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.getScriptedCamera().getPositionMode();
}

function cam2_setcollisionmode(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const objects = state.intStack[state.intStackPointer] == 1;
    const terrain = state.intStack[state.intStackPointer + 1] == 1;
    client.mainLogicManager.getScriptedCamera().setCollision(objects, terrain);
}

function cam2_setpositionpointcollision(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getPositionMode() === PositionMode.POINT) {
        client.mainLogicManager
            .getScriptedCamera()
            .getPositionController()
            .setTerrainCollision(state.intStack[--state.intStackPointer] === 1);
    }
}

function cam2_setfieldofviewscreen(state: ClientScriptState): void {
    state.intStackPointer -= 3;
    const width = state.intStack[state.intStackPointer];
    const height = state.intStack[state.intStackPointer + 1];
    const focalLength = state.intStack[state.intStackPointer + 2];
    const horizontal = 4 * Math.atan(width / 2 / focalLength);
    const vertical = 4 * Math.atan(height / 2 / focalLength);
    client.mainLogicManager.getScriptedCamera().setViewAngles(vertical, horizontal);
}

function cam2_settraildistance(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const distance = state.intStack[state.intStackPointer];
    const scale = state.intStack[state.intStackPointer + 1] / 1000;
    client.mainLogicManager.getScriptedCamera().setTrail(distance, scale);
}

function cam2_setdepthplanes(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const near = state.intStack[state.intStackPointer];
    client.mainLogicManager.getScriptedCamera().setNear(near);
}

function cam2_setsnapdistances(state: ClientScriptState): void {
    state.intStackPointer -= 3;
    client.mainLogicManager
        .getScriptedCamera()
        .setSnapDistances(
            state.intStack[state.intStackPointer],
            state.intStack[state.intStackPointer + 1],
            state.intStack[state.intStackPointer + 2]
        );
}

function cam2_resetsnapdistances(): void {
    client.mainLogicManager.getScriptedCamera().resetSnapDistances();
}

function cam2_setlookatorientation_vector(state: ClientScriptState): void {
    state.intStackPointer -= 3;
    if (client.mainLogicManager.getScriptedCamera().getLookatMode() !== LookatMode.ORIENTATION) {
        throw new Error('1770 ');
    }
    client.mainLogicManager
        .getScriptedCamera()
        .getLookatController()
        .setDirection(
            state.intStack[state.intStackPointer],
            state.intStack[state.intStackPointer + 1],
            state.intStack[state.intStackPointer + 2]
        );
}

function cam2_setlookatorientation_yrotation(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getLookatMode() !== LookatMode.ORIENTATION) {
        throw new Error('1771 ');
    }
    client.mainLogicManager.getScriptedCamera().getLookatController().setYawDelta(state.intStack[--state.intStackPointer]);
}

function cam2_setlookatorientation_xrotation(state: ClientScriptState): void {
    if (client.mainLogicManager.getScriptedCamera().getLookatMode() !== LookatMode.ORIENTATION) {
        throw new Error('1772 ');
    }
    client.mainLogicManager.getScriptedCamera().getLookatController().setPitchDelta(state.intStack[--state.intStackPointer]);
}

function cam2_setlookatorientation_xmovement(state: ClientScriptState): void {
    if (
        client.mainLogicManager.getScriptedCamera().getLookatMode() !== LookatMode.ORIENTATION ||
        client.mainLogicManager.getScriptedCamera().getPositionMode() !== PositionMode.POINT
    ) {
        throw new Error('1773 ');
    }
    client.mainLogicManager.getScriptedCamera().getLookatController().setStrafeDelta(state.intStack[--state.intStackPointer]);
}

function cam2_setlookatorientation_zmovement(state: ClientScriptState): void {
    if (
        client.mainLogicManager.getScriptedCamera().getLookatMode() !== LookatMode.ORIENTATION ||
        client.mainLogicManager.getScriptedCamera().getPositionMode() !== PositionMode.POINT
    ) {
        throw new Error('1774 ');
    }
    client.mainLogicManager.getScriptedCamera().getLookatController().setForwardDelta(state.intStack[--state.intStackPointer]);
}

function cam2_setlookatorientation_maxdistanceclamping(state: ClientScriptState): void {
    state.intStackPointer -= 6;
    const origin = state.popCoordFine();
    if (client.mainLogicManager.getScriptedCamera().getLookatMode() !== LookatMode.ORIENTATION) {
        throw new Error('1775 ');
    }
    client.mainLogicManager
        .getScriptedCamera()
        .getLookatController()
        .setMovementBounds(
            origin.position,
            state.intStack[state.intStackPointer],
            state.intStack[state.intStackPointer + 1],
            state.intStack[state.intStackPointer + 2],
            state.intStack[state.intStackPointer + 3],
            state.intStack[state.intStackPointer + 4],
            state.intStack[state.intStackPointer + 5]
        );
}

function cam2_addeffect_shake(state: ClientScriptState): void {
    state.intStackPointer -= 3;
    const camera = client.mainLogicManager.getScriptedCamera();
    const mode = state.intStack[state.intStackPointer];
    let amplitude = state.intStack[state.intStackPointer + 1];
    const frequency = state.intStack[state.intStackPointer + 2] / 1000;
    if (mode === ShakeMode.ROTATE_X || mode === ShakeMode.ROTATE_Y || mode === ShakeMode.ROTATE_Z) {
        amplitude = AngleConversion.normaliseAngle(amplitude);
        if (amplitude < 0) {
            amplitude += 2 * Math.PI;
        }
    }
    const id = camera.nextEffectId();
    const effect = new Shake({
        id: id,
        mode: mode,
        amplitude: amplitude,
        frequency: frequency
    });
    camera.addEffect(effect);
    state.intStack[state.intStackPointer++] = id;
}

function cam2_addeffect_ztilt(state: ClientScriptState): void {
    state.intStackPointer--;
    const camera = client.mainLogicManager.getScriptedCamera();
    const angle = AngleConversion.normaliseAngle(state.intStack[state.intStackPointer]);
    const id = camera.nextEffectId();
    const effect = new ZTilt({
        id: id,
        angle: angle
    });
    camera.addEffect(effect);
    state.intStack[state.intStackPointer++] = id;
}

function cam2_updateeffect_ztilt(state: ClientScriptState): void {
    state.intStackPointer -= 2;
    const camera = client.mainLogicManager.getScriptedCamera();
    const id = state.intStack[state.intStackPointer];
    const angle = AngleConversion.normaliseAngle(state.intStack[state.intStackPointer + 1]);
    const effect = camera.getEffect(id);
    if (effect === undefined) {
        throw new Error('1776 ');
    }
    if (effect.getEffectType() !== CameraEffectType.Z_TILT) {
        throw new Error('1777 ');
    }
    effect.setAngle(angle);
}

function cam2_removeeffect(state: ClientScriptState): void {
    const id = state.intStack[--state.intStackPointer];
    client.mainLogicManager.getScriptedCamera().removeEffect(id);
}

function cam2_removealleffects(): void {
    client.mainLogicManager.getScriptedCamera().clearEffects();
}

ClientScriptOpCode._cam_modeisfollowplayer.execute = cam_modeisfollowplayer;
ClientScriptOpCode._cam_forceangle.execute = cam_forceangle;
ClientScriptOpCode._cam_setfollowheight.execute = cam_setfollowheight;
ClientScriptOpCode._cam_getfollowheight.execute = cam_getfollowheight;
ClientScriptOpCode._cam_getangle_xa.execute = cam_getangle_xa;
ClientScriptOpCode._cam_getangle_ya.execute = cam_getangle_ya;
ClientScriptOpCode._cam_reset.execute = cam_reset;
ClientScriptOpCode._cam2_legacycam_ready.execute = cam2_legacycam_ready;
ClientScriptOpCode._cam_moveto.execute = cam_moveto;
ClientScriptOpCode._cam_lookat.execute = cam_lookat;
ClientScriptOpCode._cam_followcoord.execute = cam_followcoord;
ClientScriptOpCode._movecoord.execute = movecoord;
ClientScriptOpCode._cam_smoothreset.execute = cam_smoothreset;
ClientScriptOpCode._cam_removeroof.execute = cam_removeroof;
ClientScriptOpCode._spline_new.execute = spline_new;
ClientScriptOpCode._spline_addpoint.execute = spline_addpoint;
ClientScriptOpCode._spline_length.execute = spline_length;
ClientScriptOpCode._cam_movealong.execute = cam_movealong;
ClientScriptOpCode._cam_inc_x.execute = cam_inc_x;
ClientScriptOpCode._cam_dec_x.execute = cam_dec_x;
ClientScriptOpCode._cam_inc_y.execute = cam_inc_y;
ClientScriptOpCode._cam_dec_y.execute = cam_dec_y;
ClientScriptOpCode._viewport_setfov.execute = viewport_setfov;
ClientScriptOpCode._viewport_setzoom.execute = viewport_setzoom;
ClientScriptOpCode._viewport_clampfov.execute = viewport_clampfov;
ClientScriptOpCode._viewport_geteffectivesize.execute = viewport_geteffectivesize;
ClientScriptOpCode._viewport_getfov.execute = viewport_getfov;
ClientScriptOpCode._viewport_getzoom.execute = viewport_getzoom;
ClientScriptOpCode._cam2_isenabled.execute = cam2_isenabled;
ClientScriptOpCode._cam2_enable.execute = cam2_enable;
ClientScriptOpCode._cam2_setlookatmode.execute = cam2_setlookatmode;
ClientScriptOpCode._cam2_setpositionmode.execute = cam2_setpositionmode;
ClientScriptOpCode._cam2_setlookatacceleration.execute = cam2_setlookatacceleration;
ClientScriptOpCode._cam2_setpositionacceleration.execute = cam2_setpositionacceleration;
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = cam2_setlookatmaxspeed;
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = cam2_setpositionmaxspeed;
ClientScriptOpCode._cam2_setlookatpoint_point.execute = cam2_setlookatpoint_point;
ClientScriptOpCode._cam2_setfieldofview.execute = cam2_setfieldofview;
ClientScriptOpCode._cam2_setpositionpoint_point.execute = cam2_setpositionpoint_point;
ClientScriptOpCode._cam2_getpositionpoint_point.execute = cam2_getpositionpoint_point;
ClientScriptOpCode._cam2_setlookatspline_spline.execute = cam2_setlookatspline_spline;
ClientScriptOpCode._cam2_setpositionspline_spline.execute = cam2_setpositionspline_spline;
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = cam2_getpositionentity_lookatangleoffsets;
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = cam2_getpositionentity_lookatangle;
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = cam2_getpositionentity_lookatdistance;
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = cam2_getpositionentity_angleoffsets;
ClientScriptOpCode._cam2_setpositionentity_player.execute = cam2_setpositionentity_player;
ClientScriptOpCode._cam2_setpositionentity_npc.execute = cam2_setpositionentity_npc;
ClientScriptOpCode._cam2_setlookatentity_player.execute = cam2_setlookatentity_player;
ClientScriptOpCode._cam2_setlookatentity_npc.execute = cam2_setlookatentity_npc;
ClientScriptOpCode._cam2_setlinearmovementmode.execute = cam2_setlinearmovementmode;
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = cam2_setlookatangularinterpolation;
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = cam2_setpositionangularinterpolation;
ClientScriptOpCode._cam2_setspringproperties.execute = cam2_setspringproperties;
ClientScriptOpCode._cam2_setlookatspringproperties.execute = cam2_setlookatspringproperties;
ClientScriptOpCode._cam2_setpositionspringproperties.execute = cam2_setpositionspringproperties;
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = cam2_setlookatacceleration_axis;
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = cam2_setpositionacceleration_axis;
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = cam2_setlookatmaxspeed_axis;
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = cam2_setpositionmaxspeed_axis;
ClientScriptOpCode._cam2_getcontrolmode.execute = cam2_getcontrolmode;
ClientScriptOpCode._cam2_getlookatmode.execute = cam2_getlookatmode;
ClientScriptOpCode._cam2_getpositionmode.execute = cam2_getpositionmode;
ClientScriptOpCode._cam2_setcollisionmode.execute = cam2_setcollisionmode;
ClientScriptOpCode._cam2_setpositionpointcollision.execute = cam2_setpositionpointcollision;
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = cam2_setfieldofviewscreen;
ClientScriptOpCode._cam2_settraildistance.execute = cam2_settraildistance;
ClientScriptOpCode._cam2_setdepthplanes.execute = cam2_setdepthplanes;
ClientScriptOpCode._cam2_setsnapdistances.execute = cam2_setsnapdistances;
ClientScriptOpCode._cam2_resetsnapdistances.execute = cam2_resetsnapdistances;
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = cam2_setlookatorientation_vector;
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = cam2_setlookatorientation_yrotation;
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = cam2_setlookatorientation_xrotation;
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = cam2_setlookatorientation_xmovement;
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = cam2_setlookatorientation_zmovement;
ClientScriptOpCode._cam2_setlookatorientation_maxdistanceclamping.execute = cam2_setlookatorientation_maxdistanceclamping;
ClientScriptOpCode._cam2_addeffect_shake.execute = cam2_addeffect_shake;
ClientScriptOpCode._cam2_addeffect_ztilt.execute = cam2_addeffect_ztilt;
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = cam2_updateeffect_ztilt;
ClientScriptOpCode._cam2_removeeffect.execute = cam2_removeeffect;
ClientScriptOpCode._cam2_removealleffects.execute = cam2_removealleffects;
