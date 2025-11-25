
import { TransactionBlock } from "@mysten/sui.js/transactions";
import { client } from "./suiClient";
import { PACKAGE_ID, STORE_ID } from "./functionsConfig";

/**
 * Ver nombre de la tienda
 */
export async function verNombre() {
    const tx = new TransactionBlock();
    tx.moveCall({
        target: `${PACKAGE_ID}::soccer_store::ver_nombre`,
        arguments: [tx.object(STORE_ID)]
    });

    const result = await client.signAndExecuteTransactionBlock({
        transactionBlock: tx,
        options: { showEffects: true, showEvents: true }
    });

    // Si la función devuelve un evento con el nombre
    const nombreEvento = result.events?.find(e => e.type.includes("ver_nombre"));
    return nombreEvento?.parsedJson?.nombre || "Nombre no disponible";
}

/**
 * Registrar un nuevo tenis
 */
export async function agregarTenis(marca, estado, precio) {
    const tx = new TransactionBlock();
    tx.moveCall({
        target: `${PACKAGE_ID}::soccer_store::agregar_tenis`,
        arguments: [tx.object(STORE_ID), tx.pure(marca), tx.pure(estado), tx.pure(precio)]
    });

    const result = await client.signAndExecuteTransactionBlock({
        transactionBlock: tx,
        options: { showEffects: true }
    });

    return result.effects.created?.[0]?.reference?.objectId || null;
}

/**
 * Comprar un tenis
 */
export async function comprarTenis(idTenis, idCliente) {
    const tx = new TransactionBlock();
    tx.moveCall({
        target: `${PACKAGE_ID}::soccer_store::comprar_tenis`,
        arguments: [tx.object(STORE_ID), tx.object(idTenis), tx.pure(idCliente)]
    });

    const result = await client.signAndExecuteTransactionBlock({
        transactionBlock: tx,
        options: { showEffects: true }
    });

    return result.effects.status.status;
}

/**
 * Consultar inventario
 */
export async function consultarInventario() {
    const tx = new TransactionBlock();
    tx.moveCall({
        target: `${PACKAGE_ID}::soccer_store::consultar_inventario`,
        arguments: [tx.object(STORE_ID)]
    });

    const result = await client.signAndExecuteTransactionBlock({
        transactionBlock: tx,
        options: { showEffects: true, showEvents: true }
    });

    // Si devuelve eventos con tenis
    return result.events?.map(e => e.parsedJson) || [];
}


export async function actualizarPrecio(idTenis, nuevoPrecio) {
    const tx = new TransactionBlock();
    tx.moveCall({
        target: `${PACKAGE_ID}::soccer_store::actualizar_precio`,
        arguments: [tx.object(STORE_ID), tx.object(idTenis), tx.pure(nuevoPrecio)]
    });

    const result = await client.signAndExecuteTransactionBlock({
        transactionBlock: tx,
        options: { showEffects: true }
    });

    return result.effects.status.status;
}