# std-ui-ext

Optional add-ons for [`@std-ui-kit/core`](../core/README.md), built only on std-ui's public extension points
(`registerUIElementHooks`, `createClassRegistry`, `ownMetadata`). `@std-ui-kit/core` has no knowledge of them.

| Extension | Import | Docs |
|---|---|---|
| Context: `@provide` / `@consume`, `createContextKey`, `defineContext` | `@std-ui-kit/ext` or `@std-ui-kit/ext/context` | [`src/element/decorators/context/README.md`](./src/element/decorators/context/README.md) - [design](./src/element/decorators/context/design.md) |

| Bindings: `class.name=${on}` and `style.prop=${value}` template attributes (Custom attributes) | `@std-ui-kit/ext` | [`src/element/template/custom-attributes/class-style/class-style.custom-attribute.ts`](./src/element/template/custom-attributes/class-style/class-style.custom-attribute.ts) - [grammar](../core/src/element/template/factory/compile-attributes.md#binding-name-grammar) |

Importing the package registers its lifecycle hooks with `UIElement` as a side effect, so import it
before any element that uses it connects.

The decorator-free form moved out of `defineElement`: use `defineContext(Class, { provide, consume })`
(before `defineElement`).
