
export function validarPedido(id: unknown): boolean {
    return typeof id === "number" && Number.isInteger(id) && id > 0
}

export function validarRequestPedido(id: unknown): boolean {
    return typeof id === "string" &&
        /^[1-9]\d*$/.test(id) &&
        Number.isSafeInteger(Number(id))
}

 
