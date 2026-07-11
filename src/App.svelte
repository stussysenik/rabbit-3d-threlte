<!--
  App.svelte — the gallery shell.

  A slim rail of Pantone-style swatches down the left; the active koan fills the
  rest. The curriculum reads top to bottom: 00 → 05, computation → abstraction →
  the optical-physics finale. Arrow keys page between koans.
-->
<script lang="ts">
  import Koan0 from './koans/Koan0_Form.svelte'
  import Koan1 from './koans/Koan1_Eye.svelte'
  import Koan2 from './koans/Koan2_Light.svelte'
  import Koan3 from './koans/Koan3_Surface.svelte'
  import Koan4 from './koans/Koan4_Material.svelte'
  import Koan5 from './koans/Koan5_Diffusion.svelte'

  const koans = [
    { n: '00', title: 'The Form', accent: '#d8d3c4', component: Koan0 },
    { n: '01', title: 'The Eye', accent: '#bcae8e', component: Koan1 },
    { n: '02', title: 'The Light', accent: '#caa45c', component: Koan2 },
    { n: '03', title: 'The Surface', accent: '#d8b15a', component: Koan3 },
    { n: '04', title: 'The Material', accent: '#88292f', component: Koan4 },
    { n: '05', title: 'Diffusion', accent: '#5ad1c4', component: Koan5 },
  ]

  let active = $state(0)
  const Current = $derived(koans[active].component)

  function onkey(e: KeyboardEvent) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') active = Math.min(active + 1, koans.length - 1)
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') active = Math.max(active - 1, 0)
  }
</script>

<svelte:window onkeydown={onkey} />

<div class="app">
  <nav class="rail">
    <div class="brand">Bunny Koans</div>
    {#each koans as k, i}
      <button
        class:active={active === i}
        style="--c:{k.accent}"
        title="Koan {k.n} · {k.title}"
        onclick={() => (active = i)}
      >
        <span class="swatch-chip"></span>
        <span class="num">{k.n}</span>
      </button>
    {/each}
  </nav>

  <main>
    {#key active}
      <Current />
    {/key}
  </main>
</div>
