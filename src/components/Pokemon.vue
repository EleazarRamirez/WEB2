<script setup>
import axios from 'axios'
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const pokemons = ref([])
const nextUrl = ref(null)
const prevUrl = ref(null)

const totalPokemons = ref(0)
const limit = 20
const currentOffset = ref(0)

const currentPage = computed(() => Math.floor(currentOffset.value / limit) + 1)
const totalPages = computed(() => Math.ceil(totalPokemons.value / limit))

const getData = async (url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`) => {
  try {

    const { data } = await axios.get(url)

    pokemons.value = data.results
    nextUrl.value = data.next
    prevUrl.value = data.previous
    totalPokemons.value = data.count

    const urlParams = new URL(url).searchParams
    currentOffset.value = Number(urlParams.get('offset')) || 0

  } catch (error) {
    console.log(error)
  }
}

const nextPage = () => {
  if (nextUrl.value) {
    getData(nextUrl.value)
  }
}

const prevPage = () => {
  if (prevUrl.value) {
    getData(prevUrl.value)
  }
}

getData()
</script>

<template>

<div class="min-h-screen bg-linear-to-br from-blue-400 via-purple-300 to-blue-600 p-10">

<h1 class="text-5xl font-bold text-center mb-10 text-gray-800 drop-shadow">
Pokemones
</h1>

<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">

<RouterLink
v-for="pokemon in pokemons"
:key="pokemon.name"
:to="{ name: 'PokeViews', params: { name: pokemon.name }}"
class="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-110 hover:bg-yellow-100 transition transform duration-300"
>

<h2 class="text-lg font-semibold capitalize text-gray-700">
{{ pokemon.name }}
</h2>

</RouterLink>

</div>

<div class="flex flex-col items-center gap-4 mt-10">

<div class="text-white font-semibold text-lg">
Página {{ currentPage }} de {{ totalPages }}
</div>

<div class="flex gap-6">

<button
@click="prevPage"
:disabled="!prevUrl"
class="bg-white px-6 py-2 rounded-lg shadow hover:bg-gray-200 disabled:opacity-40"
>
Anterior
</button>

<button
@click="nextPage"
:disabled="!nextUrl"
class="bg-white px-6 py-2 rounded-lg shadow hover:bg-gray-200 disabled:opacity-40"
>
Siguiente
</button>

</div>

</div>
</div>
</template>