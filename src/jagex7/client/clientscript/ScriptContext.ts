import type { Client } from '../../../Client';
import type { InterfaceList } from '../../game/runetek5/config/iftype/InterfaceList';

export let client: typeof Client;
export let interfaces: InterfaceList;

export function initScriptContext(gameClient: typeof Client): void {
    client = gameClient;
    interfaces = gameClient.interfaceManager.getInterfaceList();
}
