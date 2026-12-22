// 858 bootstrap.dj (module 612)
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { MapOverlayManager } from '../../draw/MapOverlayManager';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
export class WorldMapOps {
    static init(d) {
        client = d;
    }
}
let client;
ClientScriptOpCode._worldmap_closemap.execute = function (state) {
    throw new Error('1358 ');
};
ClientScriptOpCode._worldmap_setzoom.execute = function (state) {
    throw new Error('1359 ');
};
ClientScriptOpCode._worldmap_getdisplayposition.execute = function (state) {
    throw new Error('1360 ');
};
ClientScriptOpCode._worldmap_3dview_enable.execute = function (state) {
    const i = state.intStack[--state.intStackPointer];
    if (WorldMapAreas.getAreaByID(i) === undefined) {
        throw new Error('1361 ' + i + '1361 ');
    }
    client.sceneManager.saveActiveWorldIndex();
    openMapArea(i);
};
ClientScriptOpCode._worldmap_3dview_disable.execute = function (state) {
    client.sceneManager.restoreActiveWorldIndex();
    let worlds = client.sceneManager.getWorlds();
    for (var d = 0; d < worlds.length; d++) {
        worlds[d].getCurrentWorldMapArea().member6082();
    }
    client.sceneManager.destroyWorldMapWorlds();
    worlds = client.sceneManager.getWorlds();
    for (var d = 0; d < worlds.length; d++) {
        worlds[d].member4691(false);
    }
    client.mapOverlayManager.member9261();
};
ClientScriptOpCode._worldmap_3dview_active.execute = function (state) {
    const activeWorld = client.sceneManager.getActiveWorld();
    if (activeWorld !== null && activeWorld.member4719()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._worldmap_3dview_setlighting.execute = function (state) {
    state.intStackPointer -= 5;
    const k = state.intStack[state.intStackPointer] / 100;
    const j = state.intStack[state.intStackPointer + 1] / 100;
    const h = state.intStack[state.intStackPointer + 2];
    const e = state.intStack[state.intStackPointer + 3];
    const d = state.intStack[state.intStackPointer + 4];
    const world = client.sceneManager.getActiveWorld();
    if (world !== null) {
        world.setWorldMap3DViewLighting(k, j, h, e, d);
    }
};
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    if (e === 0) {
        LODConstants.setWorldMapDistanceForHigh(g);
    } else if (e === 1) {
        LODConstants.setWorldMapDistanceForMedium(g);
    } else if (e === 2) {
        LODConstants.setWorldMapDistanceForLow(g);
    }
};
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (e === 0) {
        state.intStack[state.intStackPointer++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (e === 1) {
        state.intStack[state.intStackPointer++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (e === 2) {
        state.intStack[state.intStackPointer++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        state.intStack[state.intStackPointer++] = -1;
    }
};
ClientScriptOpCode._worldmap_3dview_settextfont.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    if (e === MapOverlayManager.member9239) {
        client.mapOverlayManager.setTextFontIDSmall(d);
    } else if (e === MapOverlayManager.member9240) {
        client.mapOverlayManager.setTextFontIDMedium(d);
    } else if (e === MapOverlayManager.member9241) {
        client.mapOverlayManager.setTextFontIDLarge(d);
    }
};
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    let d = undefined;
    if (e === MapOverlayManager.member9239) {
        d = client.mapOverlayManager.getTextFontIDSmall();
    } else if (e === MapOverlayManager.member9240) {
        d = client.mapOverlayManager.getTextFontIDMedium();
    } else if (e === MapOverlayManager.member9241) {
        d = client.mapOverlayManager.getTextFontIDLarge();
    }
    if (d === undefined) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = d;
    }
};
ClientScriptOpCode._worldmap_setcategorypriority.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    client.mapOverlayManager.setCategoryPriority(g, d);
};
ClientScriptOpCode._worldmap_getcategorypriority.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.mapOverlayManager.getCategoryPriority(e);
};
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = function (state) {
    state.intStackPointer -= 3;
    const e = client.sceneManager.getActiveWorld();
    const h = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    const i = state.intStack[state.intStackPointer + 2];
    let j = client.mapOverlayManager.member9300(h, d, i);
    if (j === undefined) {
        j = null;
    }
    state.objectStack[state.objectStackPointer++] = j;
};
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = function (state) {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer] * MapConstants.FINE_PER_TILE;
    const h = state.intStack[state.intStackPointer + 1] * MapConstants.FINE_PER_TILE;
    const g = MapOverlayManager.member9299(d, 0, h);
    state.intStack[state.intStackPointer++] = Math.floor(g.x);
    state.intStack[state.intStackPointer++] = Math.floor(g.y);
};
ClientScriptOpCode._worldmap_coordinmap.execute = function (state) {
    state.intStackPointer -= 2;
    let j = false;
    var h: any = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    var h: any = new CoordGrid(0, (h >> 14) & 16383, h & 16383);
    const areasByCoord = WorldMapAreas.getAreasByCoord(h);
    if (areasByCoord === null) {
        state.intStackPointer += 2;
        return true;
    }
    for (let config = 0; config < areasByCoord.length; config++) {
        if (areasByCoord[config].getConfigID() === g) {
            j = true;
            break;
        }
    }
    if (j) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._worldmap_disableelement.execute = function (state) {
    state.intStackPointer -= 2;
    const element = state.intStack[state.intStackPointer];
    const disabled = state.intStack[state.intStackPointer + 1] === 0;
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, element);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    client.mapOverlayManager.setDisableElement(element, disabled);
};
ClientScriptOpCode._worldmap_disableelementcategory.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1] === 0;
    client.mapOverlayManager.setDisableElementCategory(e, g);
};
ClientScriptOpCode._worldmap_disableelements.execute = function (state) {
    const e = state.intStack[--state.intStackPointer] === 0;
    client.mapOverlayManager.setDisableElements(e);
};
ClientScriptOpCode._worldmap_findnearestelement.execute = function (state) {
    state.intStackPointer -= 2;
    const i = state.intStack[state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, i);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const coordGrid = new CoordGrid(state.intStack[state.intStackPointer + 1]);
    const d = client.mapOverlayManager.findNearestElement(configType, coordGrid);
    if (d === undefined) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = d.pack();
    }
};
ClientScriptOpCode._worldmap_flashelement.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    client.mapOverlayManager.flashElement(g);
};
ClientScriptOpCode._worldmap_flashelementcategory.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    const g = client.mapOverlayManager.flashElementCategory(e);
};
ClientScriptOpCode._worldmap_setflashloops.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    client.mapOverlayManager.setFlashLoops(d);
};
ClientScriptOpCode._worldmap_setflashloops_default.execute = function (state) {
    client.mapOverlayManager.setFlashLoops(client.mapOverlayManager.defaultFlashLoops);
};
ClientScriptOpCode._worldmap_setflashtics.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    client.mapOverlayManager.setFlashTics(e);
};
ClientScriptOpCode._worldmap_setflashtics_default.execute = function (state) {
    client.mapOverlayManager.setFlashTics(client.mapOverlayManager.defaultFlashTics);
};
ClientScriptOpCode._worldmap_perpetualflash.execute = function (state) {
    const e = state.intStack[--state.intStackPointer] === 1;
    client.mapOverlayManager.setPerpetualFlash(e);
};
ClientScriptOpCode._worldmap_stopcurrentflashes.execute = function (state) {
    client.mapOverlayManager.stopCurrentFlashes();
};
ClientScriptOpCode._worldmap_getconfigorigin.execute = function (state) {
    const id = state.intStack[--state.intStackPointer];
    const config = WorldMapAreas.getAreaByID(id);
    if (config === null) {
        state.intStackPointer++;
        return true;
    }
    if (config === undefined) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = config.getOrigin().pack();
    }
};
ClientScriptOpCode._worldmap_getconfigsize.execute = function (state) {
    const id = state.intStack[--state.intStackPointer];
    const config = WorldMapAreas.getAreaByID(id);
    if (config === null) {
        state.intStackPointer++;
        return true;
    }
    if (config === undefined) {
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
    } else {
        const bounds = config.getBounds();
        state.intStack[state.intStackPointer++] = bounds.displayMaxX - bounds.displayMinX;
        state.intStack[state.intStackPointer++] = bounds.displayMaxZ - bounds.displayMinZ;
    }
};
ClientScriptOpCode._worldmap_getconfigbounds.execute = function (state) {
    const id = state.intStack[--state.intStackPointer];
    const config = WorldMapAreas.getAreaByID(id);
    if (config === null) {
        state.intStackPointer++;
        return true;
    }
    if (config === undefined) {
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
    } else {
        const bounds = config.getBounds(true);
        state.intStack[state.intStackPointer++] = bounds.displayMinX;
        state.intStack[state.intStackPointer++] = bounds.displayMinZ;
        state.intStack[state.intStackPointer++] = bounds.displayMaxX;
        state.intStack[state.intStackPointer++] = bounds.displayMaxZ;
    }
};
ClientScriptOpCode._worldmap_getconfigzoom.execute = function (state) {
    const id = state.intStack[--state.intStackPointer];
    const areaByID = WorldMapAreas.getAreaByID(id);
    if (areaByID === null) {
        state.intStackPointer++;
        return true;
    }
    if (areaByID === undefined) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = areaByID.getZoom();
    }
};
ClientScriptOpCode._worldmap_getcurrentmap.execute = function (state) {
    const config = client.sceneManager.getActiveWorld();
    state.intStack[state.intStackPointer++] = config !== null ? config.getCurrentWorldMapArea().getConfigID() : -1;
};
ClientScriptOpCode._worldmap_getdisableelement.execute = function (state) {
    const id = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, id);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    const disableElement = client.mapOverlayManager.getDisableElement(id);
    state.intStack[state.intStackPointer++] = disableElement ? 0 : 1;
};
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    const disableElementCategory = client.mapOverlayManager.getDisableElementCategory(e);
    state.intStack[state.intStackPointer++] = disableElementCategory ? 0 : 1;
};
ClientScriptOpCode._worldmap_getdisableelements.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mapOverlayManager.getDisableElements() ? 0 : 1;
};
ClientScriptOpCode._worldmap_disabletextsize.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1] === 1;
    if (e < 0 || e > 2) {
        return;
    }
    client.mapOverlayManager.setDisableTextSize(e, d);
};
ClientScriptOpCode._worldmap_getdisabletextsize.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    if (d < 0 || d > 2) {
        state.intStack[state.intStackPointer++] = 0;
        return;
    }
    state.intStack[state.intStackPointer++] = client.mapOverlayManager.getDisableTextSize(d) ? 1 : 0;
};
ClientScriptOpCode._worldmap_disabletype.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1] === 1;
    if (!client.mapOverlayManager.setDisableType(g, d)) {
        return;
    }
};
ClientScriptOpCode._worldmap_getdisabletype.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    let disableType = client.mapOverlayManager.getDisableType(g);
    if (disableType === undefined) {
        disableType = false;
    }
    state.intStack[state.intStackPointer++] = disableType ? 1 : 0;
};
ClientScriptOpCode._worldmap_getdisplaycoord.execute = function (state) {
    const coordGrid = new CoordGrid(state.intStack[--state.intStackPointer]);
    const displayCoord = client.sceneManager.getActiveWorld().getCurrentWorldMapArea().getDisplayCoord(coordGrid);
    if (displayCoord === undefined) {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = displayCoord.x;
        state.intStack[state.intStackPointer++] = displayCoord.z;
    }
};
ClientScriptOpCode._worldmap_getmap.execute = function (state) {
    var e: any = state.intStack[--state.intStackPointer];
    var e: any = new CoordGrid(0, (e >> 14) & 16383, e & 16383);
    const areaByCoord = WorldMapAreas.getAreaByCoord(e);
    if (areaByCoord === null) {
        state.intStackPointer++;
        return true;
    }
    if (areaByCoord === undefined) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = areaByCoord.getConfigID();
    }
};
ClientScriptOpCode._worldmap_getmapname.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    const areaByID = WorldMapAreas.getAreaByID(e);
    if (areaByID === null) {
        state.intStackPointer++;
        return true;
    }
    if (areaByID === undefined || areaByID.getName() === undefined) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = areaByID.getName();
    }
};
ClientScriptOpCode._worldmap_getsize.execute = function (state) {
    throw new Error('1362 ');
};
ClientScriptOpCode._worldmap_getsourcecoord.execute = function (state) {
    throw new Error('1363 ');
};
ClientScriptOpCode._worldmap_getsourceposition.execute = function (state) {
    throw new Error('1364 ');
};
ClientScriptOpCode._worldmap_getzoom.execute = function (state) {
    throw new Error('1365 ');
};
ClientScriptOpCode._worldmap_isloaded.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mapOverlayManager.isLoaded() ? 1 : 0;
};
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = function (state) {
    throw new Error('1366 ');
};
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = function (state) {
    throw new Error('1367 ');
};
ClientScriptOpCode._worldmap_jumptodisplaycoord_instant.execute = function (state) {
    throw new Error('1368 ');
};
ClientScriptOpCode._worldmap_jumptosourcecoord_instant.execute = function (state) {
    throw new Error('1369 ');
};
ClientScriptOpCode._worldmap_listelement_next.execute = function (state) {
    const e = client.mapOverlayManager.member9306();
    if (e === undefined) {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = e.member9295;
        state.intStack[state.intStackPointer++] = e.member9296;
    }
};
ClientScriptOpCode._worldmap_listelement_start.execute = function (state) {
    const e = client.mapOverlayManager.member9305();
    if (e === undefined) {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = e.member9295;
        state.intStack[state.intStackPointer++] = e.member9296;
    }
};
ClientScriptOpCode._worldmap_setmap.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    openMapArea(d);
};
ClientScriptOpCode._worldmap_setmap_coord.execute = function (state) {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    var e: any = state.intStack[state.intStackPointer + 1];
    var e: any = new CoordGrid(e);
    openMapArea(d, e);
};
ClientScriptOpCode._worldmap_setmap_coord_override.execute = function (state) {
    state.intStackPointer -= 2;
    const area = state.intStack[state.intStackPointer];
    var e: any = state.intStack[state.intStackPointer + 1];
    var e: any = new CoordGrid(e);
    openMapArea(area, e);
};
var openMapArea = function (areaId, coord?: any) {
    const h = client.mainLogicManager.member5985();
    let j = client.sceneManager.setActiveWorldByAreaID(areaId, true);
    if (!j && coord !== undefined) {
        j = client.sceneManager.setActiveWorldByCoord(coord);
    }
    if (!j) {
        if (!client.sceneManager.member8270(areaId, h, false, true)) {
            if (coord !== undefined) {
                if (!client.sceneManager.createWorldFromWorldArea(coord, h, false, true)) {
                    return;
                }
            }
        }
    }
    const world = client.sceneManager.getActiveWorld();
    world.setWorldMapWorld(true);
    world.member4691(true);
    const config = WorldMapAreas.getAreaByID(areaId);
    if (config === undefined || config === null) {
        return;
    }
    const i = world.member5985();
    i.member1008(config.getBackgroundColour(), 0);
    client.mapOverlayManager.setWorld(world);
};
