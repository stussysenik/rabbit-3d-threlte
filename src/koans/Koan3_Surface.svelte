<!--
  Koan 3 · The Surface — fresnel: everything is a mirror at a grazing angle.

  Look at a lake from above and you see the bottom; look across it and it's a
  sheet of silver. That's the Fresnel effect, and it's one line of shader:
  reflectance rises as the surface turns away from your eye. We use it to paint
  a rim of light around the bunny's silhouette — pure view-dependent computation,
  no light source required.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import { ShaderMaterial, Color } from 'three'
  import Koan from '../lib/Koan.svelte'
  import Bunny from '../lib/Bunny.svelte'
  import Slider from '../lib/Slider.svelte'

  let power = $state(2.6)
  let intensity = $state(1.0)

  const mat = new ShaderMaterial({
    uniforms: {
      uPower: { value: 2.6 },
      uIntensity: { value: 1.0 },
      uBase: { value: new Color('#0e0f12') },
      uRim: { value: new Color('#d8b15a') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vView;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - world.xyz);   // toward the eye
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uPower; uniform float uIntensity;
      uniform vec3 uBase; uniform vec3 uRim;
      varying vec3 vN; varying vec3 vView;
      void main() {
        // facing the eye → 1, edge-on → 0.  Invert and raise to a power.
        float fresnel = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), uPower);
        vec3 col = mix(uBase, uRim, fresnel * uIntensity);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })

  $effect(() => {
    mat.uniforms.uPower.value = power
    mat.uniforms.uIntensity.value = intensity
  })
</script>

<Koan
  n="03"
  title="The Surface"
  mantra="At the edge, every material becomes a mirror."
  accent="#d8b15a"
>
  {#snippet children()}
    <Bunny><T is={mat} /></Bunny>
  {/snippet}

  {#snippet read()}
    <div class="prose">
      <p>
        Augustin-Jean Fresnel noticed in 1818 that how much a surface reflects
        depends on your viewing angle. Head-on, glass is mostly transparent; at a
        glance, it's a mirror. Schlick gave us the cheap version every GPU runs
        today:
      </p>
      <div class="code"><span class="c">// V = direction to the eye, N = surface normal</span>
float fresnel = pow(1.0 - dot(<span class="t">N</span>, <span class="t">V</span>), power);</div>
      <p>
        Where the bunny faces you, <span class="k">dot(N, V)</span> is near 1, so
        fresnel is near 0 — dark. Around the silhouette the surface curves away,
        the dot drops toward 0, and fresnel surges to 1 — a bright rim traced
        exactly along the contour. No lamp is doing this; it's geometry and a
        power curve.
      </p>
      <h2>The exponent</h2>
      <p>
        <span class="k">power</span> controls how tightly the glow hugs the edge.
        Low and the whole bunny blooms; high and it's a razor-thin outline. This
        single term is the seed of everything that looks expensive — clearcoat,
        car paint, the sheen on velvet — and it's the backbone of the next koan.
      </p>

      <div class="controls">
        <div class="label">Fresnel</div>
        <Slider label="power (edge tightness)" min={0.5} max={6} step={0.1} bind:value={power} format={(v) => v.toFixed(1)} />
        <Slider label="intensity" min={0} max={1.5} step={0.01} bind:value={intensity} />
      </div>
    </div>
  {/snippet}
</Koan>
