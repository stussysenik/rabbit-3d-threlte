<!--
  Stage.svelte — the reusable rig: a canvas, a camera, and orbit controls.

  Every koan renders into the same kind of window onto the scene. Rather than
  repeat the plumbing six times, we wrap it once. The camera's field of view
  and position are props so Koan 1 (The Eye) can drive them with sliders, while
  every other koan just accepts the defaults.

  Threlte note: <Canvas> is the bridge to Three.js's WebGLRenderer. Everything
  inside it is declarative — <T.Foo> maps directly onto `new THREE.Foo()`.
-->
<script lang="ts">
  import { Canvas, T } from '@threlte/core'
  import { OrbitControls } from '@threlte/extras'
  import { ACESFilmicToneMapping } from 'three'
  import type { Snippet } from 'svelte'

  let {
    children,
    fov = 32,
    position = [3.2, 1.6, 4.4] as [number, number, number],
    target = [0, 0.05, 0] as [number, number, number],
    autoRotate = true,
    controls = true,
    ortho = false,
    zoom = 200,
  }: {
    children: Snippet
    fov?: number
    position?: [number, number, number]
    target?: [number, number, number]
    autoRotate?: boolean
    controls?: boolean
    ortho?: boolean
    zoom?: number
  } = $props()
</script>

{#snippet rig()}
  {#if controls}
    <OrbitControls
      enableDamping
      dampingFactor={0.08}
      {autoRotate}
      autoRotateSpeed={0.6}
      enablePan={false}
      minDistance={2}
      maxDistance={12}
      {target}
    />
  {/if}
{/snippet}

<div class="stage">
  <Canvas toneMapping={ACESFilmicToneMapping}>
    {#if ortho}
      <!-- Orthographic: parallel rays, no perspective divide → no foreshortening. -->
      <T.OrthographicCamera makeDefault {position} {zoom} near={-50} far={100}>
        {@render rig()}
      </T.OrthographicCamera>
    {:else}
      <T.PerspectiveCamera makeDefault {fov} {position} near={0.1} far={100}>
        {@render rig()}
      </T.PerspectiveCamera>
    {/if}

    {@render children()}
  </Canvas>
</div>

<style>
  .stage {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
</style>
