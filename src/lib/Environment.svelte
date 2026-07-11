<!--
  Environment.svelte — image-based lighting, with zero asset downloads.

  A physically-based material doesn't just need a light; it needs a whole
  *world* to reflect. Real renders use an HDRI photograph of a room. Three.js
  ships a procedural one — RoomEnvironment — a tiny scene of emissive panels.
  We render it once into a PMREM (a pre-filtered, mip-mapped cube map that
  encodes blurry reflections for every roughness level) and hand it to the
  scene. From then on, every PBR surface reflects a soft studio.

  This is the quietest, most powerful upgrade in real-time rendering: light
  stops being a few point sources and becomes an environment.
-->
<script lang="ts">
  import { useThrelte } from '@threlte/core'
  import { PMREMGenerator, type Texture } from 'three'
  import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
  import { onDestroy } from 'svelte'

  let { intensity = 1 }: { intensity?: number } = $props()

  const { renderer, scene, invalidate } = useThrelte()
  const pmrem = new PMREMGenerator(renderer)
  const envTex: Texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  scene.environment = envTex
  invalidate()

  // Keep reactive in case a koan animates the intensity.
  $effect(() => {
    scene.environmentIntensity = intensity
    invalidate()
  })

  onDestroy(() => {
    scene.environment = null
    envTex.dispose()
    pmrem.dispose()
  })
</script>
