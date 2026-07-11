<!--
  Koan 2 · The Light — the dot product is the whole of diffuse shading.

  This koan sits exactly on the computation↔abstraction seam. In "by hand" mode
  the bunny is lit by a shader you can read in four lines: brightness = how much
  the surface faces the light = dot(N, L). In "declarative" mode the same idea is
  expressed as a <DirectionalLight> and a standard material — Three.js writes the
  dot product for you. Same physics, two altitudes.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import { ShaderMaterial, Vector3, Color } from 'three'
  import Koan from '../lib/Koan.svelte'
  import Bunny from '../lib/Bunny.svelte'
  import Slider from '../lib/Slider.svelte'

  let mode = $state<'hand' | 'declarative'>('hand')
  let azimuth = $state(0.8)
  let elevation = $state(0.6)
  let ambient = $state(0.08)

  // A light direction from two angles (spherical → cartesian).
  let L = $derived(
    new Vector3(
      Math.cos(elevation) * Math.sin(azimuth),
      Math.sin(elevation),
      Math.cos(elevation) * Math.cos(azimuth),
    ).normalize(),
  )
  let lightPos = $derived<[number, number, number]>([L.x * 6, L.y * 6, L.z * 6])

  // The hand-written material: Lambert's cosine law and nothing else.
  const mat = new ShaderMaterial({
    uniforms: {
      uLightDir: { value: new Vector3(0, 1, 0) },
      uAmbient: { value: 0.08 },
      uColor: { value: new Color('#e9e4d6') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN;
      void main() {
        vN = normalize(mat3(modelMatrix) * normal);      // world-space normal
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir; uniform float uAmbient; uniform vec3 uColor;
      varying vec3 vN;
      void main() {
        float diffuse = max(dot(normalize(vN), normalize(uLightDir)), 0.0);
        vec3 col = uColor * (uAmbient + diffuse);        // Lambert + a floor
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })

  $effect(() => {
    mat.uniforms.uLightDir.value.copy(L)
    mat.uniforms.uAmbient.value = ambient
  })
</script>

<Koan
  n="02"
  title="The Light"
  mantra="How bright? Exactly how much the surface turns to face the light."
  accent="#caa45c"
>
  {#snippet children()}
    {#if mode === 'hand'}
      <Bunny><T is={mat} /></Bunny>
    {:else}
      <T.AmbientLight intensity={ambient * 3.14} />
      <T.DirectionalLight position={lightPos} intensity={2.6} />
      <Bunny>
        <T.MeshStandardMaterial color="#e9e4d6" roughness={0.7} metalness={0} />
      </Bunny>
    {/if}
  {/snippet}

  {#snippet read()}
    <div class="prose">
      <p>
        Point a surface straight at a light and it's bright. Turn it edge-on and
        it goes dark. That intuition <em>is</em> the math: the brightness of a
        matte surface equals the cosine of the angle between its normal
        <span class="k">N</span> and the light direction <span class="k">L</span>
        — which is just their dot product.
      </p>
      <div class="code"><span class="c">// the entire lighting model</span>
float diffuse = max(dot(<span class="t">N</span>, <span class="t">L</span>), 0.0);
vec3  color   = surface * (ambient + diffuse);</div>
      <p>
        The <span class="k">max(…, 0)</span> matters: surfaces facing away get a
        negative dot product, and there's no such thing as negative light. The
        <span class="k">ambient</span> term is a humble admission that real rooms
        bounce light into the shadows.
      </p>
      <h2>The abstraction</h2>
      <p>
        Switch to <em>declarative</em>. The bunny looks the same, but now there's
        no shader in sight — just a <span class="k">DirectionalLight</span> and a
        material. Three.js runs that same <span class="k">dot(N, L)</span> for
        you, then adds specular, shadows, and energy conservation on top. You
        climbed one rung up the ladder of abstraction and bought a lot of physics.
      </p>

      <div class="controls">
        <div class="label">Shading</div>
        <div class="seg">
          <button class:on={mode === 'hand'} onclick={() => (mode = 'hand')}>by hand</button>
          <button class:on={mode === 'declarative'} onclick={() => (mode = 'declarative')}>declarative</button>
        </div>
        <Slider label="light azimuth" min={-3.14} max={3.14} step={0.01} bind:value={azimuth} format={(v) => v.toFixed(2)} />
        <Slider label="light elevation" min={-0.3} max={1.5} step={0.01} bind:value={elevation} format={(v) => v.toFixed(2)} />
        <Slider label="ambient" min={0} max={0.4} step={0.01} bind:value={ambient} />
      </div>
    </div>
  {/snippet}
</Koan>
