<!--
  Koan 1 · The Eye — a vertex's journey from object to pixel.

  The bunny lives in 3D, but your screen is flat. Getting from one to the other
  is a fixed sequence of matrix multiplies — the transform pipeline — and this
  koan walks a single vertex through every stage. Two live demos make it tangible:
  the field-of-view / distance dolly, and a perspective⇄orthographic switch that
  turns the all-important "perspective divide" on and off so you can see depth
  collapse.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import Koan from '../lib/Koan.svelte'
  import Bunny from '../lib/Bunny.svelte'
  import Slider from '../lib/Slider.svelte'
  import Steps, { type Step } from '../lib/Steps.svelte'

  let fov = $state(32)
  let dist = $state(5)
  let ortho = $state(false)
  let step = $state(0)

  // Camera on a fixed direction; the slider only changes how far back it stands.
  const dir = [0.555, 0.296, 0.777] // unit vector
  let pos = $derived<[number, number, number]>([dir[0] * dist, dir[1] * dist, dir[2] * dist])
  let zoom = $derived(820 / dist) // keep orthographic size comparable to perspective

  const steps: Step[] = [
    {
      title: 'Local space',
      math: 'p = (x, y, z, 1.0)',
      note: "The vertex as stored — a point in the rabbit's own coordinate system. The 1.0 (homogeneous w) is what makes the next steps possible.",
    },
    {
      title: 'Object → World',
      math: 'world = M · p',
      note: 'The model matrix M places, rotates and scales the rabbit into the shared scene that everything else lives in.',
    },
    {
      title: 'World → View',
      math: 'view = V · world',
      note: "The view matrix is the camera's inverse. Rather than move the camera, it moves the entire world so the camera sits at the origin, looking down −Z.",
    },
    {
      title: 'View → Clip',
      math: 'clip = P · view',
      note: 'The projection matrix P — built from fov, aspect, near and far — warps the visible frustum into a cube. Crucially, it copies depth into the w component.',
    },
    {
      title: 'The perspective divide',
      math: 'ndc = clip.xyz / clip.w',
      note: 'This single division is where 3D becomes 2D: farther points have a larger w, so dividing shrinks them. Flip to orthographic to switch the divide off and watch foreshortening vanish.',
    },
    {
      title: 'Clip → Screen',
      math: 'pixel = (ndc · 0.5 + 0.5) · viewport',
      note: 'Map the [−1, 1] cube onto your actual pixels. The vertex has landed; do this for all 1,839 and the rabbit appears.',
    },
  ]
</script>

<Koan
  n="01"
  title="The Eye"
  mantra="A camera is a matrix that folds depth into a plane."
  accent="#bcae8e"
  {fov}
  cameraPosition={pos}
  {ortho}
  {zoom}
  autoRotate={false}
>
  {#snippet children()}
    <T.AmbientLight intensity={0.5} />
    <T.DirectionalLight position={[4, 6, 4]} intensity={1.5} />
    <Bunny>
      <T.MeshStandardMaterial color="#e9e4d6" roughness={0.55} metalness={0} />
    </Bunny>
  {/snippet}

  {#snippet read()}
    <div class="prose">
      <p>
        Every vertex of the bunny is multiplied by a chain of matrices before it
        reaches the screen. None of it is magic — it's six deterministic steps,
        and you can walk them one at a time.
      </p>

      <Steps {steps} bind:index={step} label="Object → pixel" />

      <div class="controls">
        <div class="label">Projection</div>
        <div class="seg">
          <button class:on={!ortho} onclick={() => (ortho = false)}>perspective</button>
          <button class:on={ortho} onclick={() => (ortho = true)}>orthographic</button>
        </div>
        <p style="font-size:0.85rem;color:var(--ink-2);margin:.3rem 0 0;">
          {#if ortho}
            The divide is off. Parallel rays, no foreshortening — the near and far
            ears are the same size. Technically true, but it reads as flat: this is
            why games use perspective.
          {:else}
            Widen the field of view while walking the camera back (or the reverse)
            for the famous “dolly zoom” — the bunny stays put while space stretches.
          {/if}
        </p>

        {#if !ortho}
          <div style="margin-top:1rem">
            <Slider label="field of view" min={10} max={80} step={1} bind:value={fov} unit="°" format={(v) => v.toFixed(0)} />
          </div>
        {/if}
        <Slider label="distance" min={2.6} max={9} step={0.1} bind:value={dist} format={(v) => v.toFixed(1)} />
      </div>
    </div>
  {/snippet}
</Koan>
