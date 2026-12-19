# `@stdui-kit/ext` custom attributes

Extra template bindings built only on `@stdui-kit/core`'s public custom-attribute API
(`registerCustomAttribute`). Importing `@stdui-kit/ext` registers all of them.

```ts
import '@stdui-kit/ext';
import { t } from '@stdui-kit/core';

t`<button
  class.active=${isActive}
  style.--accent=${color}
  @click.prevent.stop=${onClick}
>Go</button>`;
```

| Binding | Docs |
| --- | --- |
| `class.name=${on}`, `style.prop=${value}` | [`class-style/`](./class-style/README.md) |
| `@event.modifier=${handler}` | [`event/`](./event/README.md) |

## Files

- [`index.ts`](./index.ts) - exports `classAttributeExtension`, `styleAttributeExtension`,
  `eventModifiersExtension`, `ModifierEventPart`.