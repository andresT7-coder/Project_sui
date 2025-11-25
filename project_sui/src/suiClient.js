import { SuiClient } from '@mysten/sui.js/client';

export const client = new SuiClient({
    url: 'https://fullnode.testnet.sui.io:443', // Nodo de prueba
});

