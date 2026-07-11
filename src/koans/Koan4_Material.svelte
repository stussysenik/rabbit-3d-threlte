<!--
  Koan 4 · The Material — physically based rendering, the abstraction that pays off.

  We jump to the high-abstraction end. No shader here at all — just a physical
  material parameterized the way the real world is: how metallic, how rough, how
  thick the clearcoat. Under an image-based environment, those three numbers buy
  porcelain, lacquer, gold, or chrome. This is the quietest, most expensive-
  looking line in the whole curriculum.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import Koan from '../lib/Koan.svelte'
  import Bunny from '../lib/Bunny.svelte'
  import Slider from '../lib/Slider.svelte'
  import Environment from '../lib/Environment.svelte'

  let metalness = $state(0.0)
  let roughness = $state(0.28)
  let clearcoat = $state(0.85)
</script>

<Koan
  n="04"
  title="The Material"
  mantra="Three honest numbers — metalness, roughness, clearcoat — and the light does the rest."
  accent="#88292f"
  pantone="PANTONE® 19-1934 · Rhubarb"
>
  {#snippet children()}
    <Environment />
    <Bunny>
      <T.MeshPhysicalMaterial
        color="#88292f"
        {metalness}
        {roughness}
        {clearcoat}
        clearcoatRoughness={0.15}
        envMapIntensity={1.1}
      />
    </Bunny>
  {/snippet}

  {#snippet read()}
    <div class="prose">
      <p>
        Earlier koans lit the bunny from a single direction. Real surfaces are lit
        by their <em>whole surroundings</em> — a window, a wall, the floor. We hand
        the scene a procedural studio (Three.js's <span class="k">RoomEnvironment</span>,
        pre-filtered into a reflection map) and switch to a
        <strong>physically based</strong> material.
      </p>
      <h2>The three knobs</h2>
      <p>
        <span class="k">metalness</span> — is it a dielectric (porcelain, plastic)
        or a metal (gold, steel)? <span class="k">roughness</span> — are
        reflections mirror-sharp or milky and diffuse? <span class="k">clearcoat</span>
        — a thin glossy lacquer floating over the base, like the finish on a piano
        or a sports car.
      </p>
      <p>
        These aren't arbitrary dials; they feed a microfacet BRDF that conserves
        energy — the surface can never reflect more light than it receives. That
        single constraint is why PBR looks <em>real</em> where older models looked
        plastic. Crank metalness to 1 and the rabbit becomes cast metal; lift
        roughness and it softens to unglazed clay.
      </p>
      <div class="code"><span class="c">// no GLSL — the physics is the abstraction</span>
&lt;MeshPhysicalMaterial
   metalness={'{'}{metalness.toFixed(2)}{'}'} roughness={'{'}{roughness.toFixed(2)}{'}'}
   clearcoat={'{'}{clearcoat.toFixed(2)}{'}'} /&gt;</div>

      <div class="controls">
        <div class="label">Physical surface</div>
        <Slider label="metalness" min={0} max={1} step={0.01} bind:value={metalness} />
        <Slider label="roughness" min={0.03} max={1} step={0.01} bind:value={roughness} />
        <Slider label="clearcoat" min={0} max={1} step={0.01} bind:value={clearcoat} />
      </div>
    </div>
  {/snippet}
</Koan>
