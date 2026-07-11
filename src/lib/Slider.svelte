<!--
  Slider.svelte — a labelled range input.

  The Book-of-Shaders idea: you read the math, then you *feel* it by dragging.
  Every koan exposes its core computation as one or two of these. The value is
  bindable, so a koan writes `<Slider bind:value={uniforms.power} .../>` and the
  shader updates live.
-->
<script lang="ts">
  let {
    label,
    min = 0,
    max = 1,
    step = 0.01,
    value = $bindable(0),
    format = (v: number) => v.toFixed(2),
    unit = '',
  }: {
    label: string
    min?: number
    max?: number
    step?: number
    value?: number
    format?: (v: number) => string
    unit?: string
  } = $props()
</script>

<label class="slider">
  <span class="head">
    <span class="name">{label}</span>
    <span class="val">{format(value)}{unit}</span>
  </span>
  <input type="range" {min} {max} {step} bind:value />
</label>

<style>
  .slider {
    display: block;
    margin: 0.9rem 0;
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 0.78rem;
    margin-bottom: 0.35rem;
  }
  .name {
    letter-spacing: 0.02em;
    color: var(--ink-2);
  }
  .val {
    font-family: var(--mono);
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }
  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 2px;
    background: var(--line);
    border-radius: 2px;
    outline: none;
    cursor: pointer;
  }
  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: var(--accent, var(--ink));
    border: none;
    transition: transform 0.12s ease;
  }
  input[type='range']::-webkit-slider-thumb:hover {
    transform: scale(1.25);
  }
  input[type='range']::-moz-range-thumb {
    width: 13px;
    height: 13px;
    border: none;
    border-radius: 50%;
    background: var(--accent, var(--ink));
  }
</style>
