<!--
  Koan 5 · Diffusion — color from physics, not from pigment.

  The finale, and the reason for the whole curriculum. The bunny here has no
  color of its own; its hues are born from light interfering with itself inside a
  film a few hundred nanometers thick — the same optics that paints soap bubbles,
  beetle shells, and oil on water. Everything you learned returns at once:
  normals (Koan 0), the eye vector (Koan 1), the dot product (Koan 2), Fresnel
  (Koan 3), an environment (Koan 4) — composed by hand into structural color.

  Let it auto-rotate: the colors flow across the surface because thin-film hue is
  a function of viewing angle. That motion is real diffraction, computed live.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import { ShaderMaterial, Color } from 'three'
  import Koan from '../lib/Koan.svelte'
  import Bunny from '../lib/Bunny.svelte'
  import Slider from '../lib/Slider.svelte'

  let thickness = $state(420) // film thickness in nanometers
  let ior = $state(1.9) //         index of refraction
  let sheen = $state(1.15) //      strength of the iridescent layer

  const mat = new ShaderMaterial({
    uniforms: {
      uThickness: { value: 420 },
      uIOR: { value: 1.9 },
      uSheen: { value: 1.15 },
      uBase: { value: new Color('#08080c') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vView;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - world.xyz);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      #define PI 3.141592653589793
      uniform float uThickness; uniform float uIOR; uniform float uSheen;
      uniform vec3 uBase;
      varying vec3 vN; varying vec3 vView;

      // Optical path difference (in nm) → approximate spectral color.
      // Three sinusoids tuned to the red, green and blue wavelengths; their
      // phase is set by how far light travels through the film and back.
      vec3 thinFilm(float opd) {
        vec3 lambda = vec3(680.0, 550.0, 440.0);   // R, G, B  (nm)
        vec3 phase  = (2.0 * PI / lambda) * opd;
        return 0.5 + 0.5 * cos(phase);
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(vView);
        float NdotV = max(dot(N, V), 0.0);

        // Fresnel — the iridescence rides on reflectance, strongest at the edge.
        float fres = pow(1.0 - NdotV, 5.0);

        // Snell's law gives the refracted angle inside the film; the path
        // difference grows with thickness, index, and that angle.
        float cosRefr = sqrt(1.0 - (1.0 / (uIOR * uIOR)) * (1.0 - NdotV * NdotV));
        float opd = 2.0 * uIOR * uThickness * cosRefr;
        vec3 iri = thinFilm(opd);

        // A soft analytic sky/ground to reflect, so the surface reads as glassy.
        vec3 R = reflect(-V, N);
        vec3 env = mix(vec3(0.03, 0.03, 0.05), vec3(0.62, 0.66, 0.78), R.y * 0.5 + 0.5);

        // Gentle key light so the form stays legible under the color.
        float key = max(dot(N, normalize(vec3(0.5, 0.8, 0.35))), 0.0);

        vec3 col = uBase * (0.10 + 0.45 * key);
        col += iri * mix(0.06, 1.0, fres) * uSheen;   // structural color
        col += env * fres * 0.7;                       // fresnel reflection

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })

  $effect(() => {
    mat.uniforms.uThickness.value = thickness
    mat.uniforms.uIOR.value = ior
    mat.uniforms.uSheen.value = sheen
  })
</script>

<Koan
  n="05"
  title="Diffusion"
  mantra="No pigment. The rabbit is the color of light arguing with itself."
  accent="#5ad1c4"
  pantone="STRUCTURAL · thin-film interference"
>
  {#snippet children()}
    <Bunny><T is={mat} /></Bunny>
  {/snippet}

  {#snippet read()}
    <div class="prose">
      <p>
        A soap bubble has no dye, yet it blazes with color. Light reflecting off
        the <em>top</em> of its skin meets light reflecting off the
        <em>bottom</em>, a few hundred nanometers later. Where the two waves line
        up they amplify a wavelength; where they cancel, they erase it. The
        leftover spectrum <em>is</em> the color — and it changes with every angle.
      </p>
      <p>
        We compute that directly. The <strong>optical path difference</strong> —
        how much farther the bottom ray travels — sets the phase of three waves
        tuned to red, green, and blue. Sample their cosines and you have the hue,
        for free, from geometry alone.
      </p>
      <div class="code"><span class="c">// the heart of structural color</span>
float opd = 2.0 * <span class="t">ior</span> * <span class="t">thickness</span> * cosRefracted;
vec3  hue = 0.5 + 0.5 * cos((2.0*PI / <span class="t">lambdaRGB</span>) * opd);</div>
      <p>
        <span class="k">thickness</span> is the bubble's skin in nanometers —
        thin films cycle through the spectrum quickly, thick ones slowly.
        <span class="k">ior</span> bends the light inside the film (Snell's law),
        and <span class="k">sheen</span> sets how loud the effect sings over the
        near-black base.
      </p>
      <p>
        This is "real-time diffusion": optical physics producing color that no
        texture could fake, recomputed every frame as the rabbit turns. The whole
        ladder — data, eye, light, surface, material — collapses into one luxurious
        object. <em>That</em> is the showcase.
      </p>

      <div class="controls">
        <div class="label">Thin film</div>
        <Slider label="thickness" min={120} max={900} step={5} bind:value={thickness} unit=" nm" format={(v) => v.toFixed(0)} />
        <Slider label="index of refraction" min={1.1} max={2.6} step={0.01} bind:value={ior} />
        <Slider label="sheen" min={0} max={2} step={0.01} bind:value={sheen} />
      </div>
    </div>
  {/snippet}
</Koan>
