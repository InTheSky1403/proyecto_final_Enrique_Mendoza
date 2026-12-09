# Resumen de ejecución – ToolShop (5 requests)
Fecha de ejecución: 9/12/2026, 10:15:38

## 1. Resultado por petición

| Petición | Pruebas que pasaron | Pruebas que fallaron | Observación |
|---|---|---|---|
| GET Buscar producto por nombre - 200 | 3 | 0 | Respondió 200, trajo al menos un producto y todos los nombres contienen "hammer". |
| GET Obtener producto por id existente - 200 | 3 | 0 | Respondió 200, el id coincide con el pedido y el precio es un número. |
| GET Obtener producto con id inexistente - 404 | 2 | 0 | Respondió 404 y trajo un mensaje. |
| GET Listar categorías - 200 | 3 | 0 | Respondió 200 con categorías que traen id, name y slug. |
| GET Obtener perfil sin token - 401 | 2 | 0 | Respondió 401 y trajo un mensaje de error. |

## 2. Resumen

- Se ejecutaron 13 pruebas en 5 peticiones.
- Pasaron las 13.
- No falló ninguna.

## 3. Pruebas que fallaron

No hubo pruebas fallidas, así que no hay nada que analizar en este punto.
