<!--
  Bunny.svelte — the constant.

  Across every koan the *form* never changes; only the lens does. So the bunny
  is one component that holds the shared geometry and lets each koan supply its
  own material (and any extra props) as children. This is the whole curriculum
  in one line of composition:  <Bunny> <SomeMaterial/> </Bunny>.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import { bunny } from './bunny'
  import type { Snippet } from 'svelte'

  let {
    children,
    rotation = [0, -0.5, 0] as [number, number, number],
    ...props
  }: { children?: Snippet; rotation?: [number, number, number]; [k: string]: unknown } = $props()

  const geometry = bunny()
</script>

<T.Mesh {geometry} {rotation} castShadow receiveShadow {...props}>
  {@render children?.()}
</T.Mesh>
