// 858 bootstrap.cay (module 614)
import { client } from '../ScriptContext';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';

const coordGrid = new CoordGrid();

ClientScriptOpCode._coord.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        const player = userDetails.getPlayer();
        if (player !== undefined) {
            player.member7719(coordGrid, true);
            state.intStack[state.intStackPointer++] = coordGrid.pack();
            return;
        }
    }
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._coordx.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = (e >> 14) & 16383;
};
ClientScriptOpCode._coordy.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = e >> 28;
};
ClientScriptOpCode._coordz.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = e & 16383;
};
ClientScriptOpCode._coord_fine.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        const player = userDetails.getPlayer();
        const coordFine = new CoordFine();
        player.member7721(coordFine);
        state.objectStack[state.objectStackPointer++] = coordFine;
    } else {
        state.objectStack[state.objectStackPointer++] = new CoordFine();
    }
};
ClientScriptOpCode._coordx_fine.execute = (state) => {
    const e = state.popCoordFine();
    state.intStack[state.intStackPointer++] = Math.floor(e.position[0]);
};
ClientScriptOpCode._coordy_fine.execute = (state) => {
    const e = state.popCoordFine();
    state.intStack[state.intStackPointer++] = Math.floor(e.position[1]);
};
ClientScriptOpCode._coordz_fine.execute = (state) => {
    const e = state.popCoordFine();
    state.intStack[state.intStackPointer++] = Math.floor(e.position[2]);
};
ClientScriptOpCode._coordlevel_fine.execute = (state) => {
    const e = state.popCoordFine();
    state.intStack[state.intStackPointer++] = e.level;
};
ClientScriptOpCode._movecoord_fine.execute = (state) => {
    const coordFine = new CoordFine(state.popCoordFine());
    state.intStackPointer -= 4;
    coordFine.level += state.intStack[state.intStackPointer];
    coordFine.position[0] += state.intStack[state.intStackPointer + 1];
    coordFine.position[1] += state.intStack[state.intStackPointer + 2];
    coordFine.position[2] += state.intStack[state.intStackPointer + 3];
    state.objectStack[state.objectStackPointer++] = coordFine;
};
ClientScriptOpCode._coord_gridtofine.execute = (state) => {
    state.intStackPointer -= 2;
    const h = state.intStack[state.intStackPointer];
    const e = state.intStack[state.intStackPointer + 1] === 1;
    const g = new CoordGrid(h);
    state.objectStack[state.objectStackPointer++] = g.toFine(e);
};
ClientScriptOpCode._coord_finetogrid.execute = (state) => {
    const e = new CoordGrid(state.popCoordFine());
    state.intStack[state.intStackPointer++] = e.pack();
};
