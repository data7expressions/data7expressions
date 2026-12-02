# Quitar elementos del modelo de 3xpr

Aplicado en la rama `feature/3xpr-remove-function` (sin liberar, `.changeset/3xpr-remove-function.md`). Al
implementarlo apareció un bug, también arreglado: `Expressions.addOperator` le pasaba al modelo la firma y la función
al revés, así que agregar un operador desde `expressions` daba `invalid signature`. Este documento se borra una vez
liberado.

Objetivo: que una aplicación que extiende 3xpr y **recarga** lo que agregó (λORM con las funciones de los proyectos de
su schema, lambda-orm/core#274) pueda quitar lo que ya no tiene. Hoy el `ModelService` solo agrega (`addEnum`,
`addConstant`, `addFormat`, `addOperator`, `addFunction`, `addOperatorAlias`, `addFunctionAlias`): lo que sale de la
aplicación queda registrado para siempre.

## 1. Lo que se agrega

Al `ModelService` (y a `Expressions`, que lo expone), un `remove…` por cada `add…`. Cada uno devuelve `false` cuando lo
que se quita no está:

| Método | Quita |
| --- | --- |
| `removeFunction(name)` | Una función y los alias que la refieren. `name` es el de la función, no un alias. |
| `removeFunctionAlias(alias)` | Un alias de función; la función queda. |
| `removeOperator(name, operands?)` | Un operador: el de esa cantidad de operandos, o todos (`-` unario y binario). Sin ninguno, también sus alias. |
| `removeOperatorAlias(alias)` | Un alias de operador; el operador queda. |
| `removeEnum(name)` | Un enum. |
| `removeConstant(name)` | Una constante. |
| `removeFormat(name)` | Un formato. |

Lo quitado se puede volver a agregar.

## 2. La caché de compilación

`OperandBuilderCacheDecorator` guarda el operand compilado **por el texto** de la expresión, y al compilar se resuelven
las constantes y los enums (`Status.on` queda como una constante) y se pliegan las llamadas determinísticas con
argumentos constantes. Quitar un elemento no alcanza: una expresión ya compilada seguiría con lo que había.

- El `ModelService` tiene una **versión** (`version`) que cambia con cada `add…` y cada `remove…`.
- La clave de la caché lleva esa versión: lo compilado antes de un cambio del modelo se compila otra vez. Lo viejo
  queda en la caché sin usarse (`ICache` de h3lp no tiene `clear`); cambia solo al cargar o recargar una aplicación.
- Una llamada a una función se resuelve al evaluar (con `deterministic: false` no se pliega), así que una expresión
  cacheada que llama a una función quitada falla al evaluar: `function: x not found`.

## 3. Pruebas

`packages/3xpr/src/dev/__tests__/removeElements.test.ts`: cada `remove…` (lo quitado ya no está, `false` la segunda
vez, se puede volver a agregar), los alias, un operador por cantidad de operandos, y que una expresión ya compilada que
usaba una constante, un enum o una función quitada no los usa más.

## 4. Después

- Changeset minor de `3xpr`; README (sección *Extend*).
- λORM: `AppFunctionRegistry` (`packages/base`) ya usa `removeFunction` cuando la versión de 3xpr lo tiene; subir la
  dependencia una vez liberado.
