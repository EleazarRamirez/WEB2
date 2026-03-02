<script setup>
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

const route = useRoute()
const router = useRouter()

const pokemon = ref(null)

const back = () => {
  router.push('/pokemon')
}

const getData = async () => {
  try {

    const { data } = await axios.get(
      `https://pokeapi.co/api/v2/pokemon/${route.params.name}`
    )

    pokemon.value = data

  } catch (error) {
    console.log(error)
  }
}

onMounted(getData)
</script>

<template>

<div class="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-300 to-blue-600 flex items-center justify-center p-10">

<div
v-if="pokemon"
class="bg-gray-900 text-white rounded-3xl shadow-2xl p-10 w-[420px] text-center border border-purple-500"
>

<h1 class="text-4xl font-bold capitalize text-yellow-400 mb-2">
{{ pokemon.name }}
</h1>

<p class="text-gray-400 mb-6">
#{{ pokemon.id }}
</p>

<img
:src="pokemon.sprites.other['official-artwork'].front_default"
class="mx-auto w-56 mb-6 drop-shadow-lg"
/>

<!-- Tipos -->

<div class="mb-4">
<p class="text-gray-300 mb-2">Tipos</p>

<span
v-for="type in pokemon.types"
:key="type.type.name"
class="inline-block bg-purple-600 px-4 py-1 rounded-full text-sm mr-2 capitalize"
>
{{ type.type.name }}
</span>

</div>

<!-- Altura y peso -->

<div class="flex justify-around text-sm mb-6">

<div>
<p class="text-gray-400">Altura</p>
<p class="font-bold">{{ pokemon.height / 10 }} m</p>
</div>

<div>
<p class="text-gray-400">Peso</p>
<p class="font-bold">{{ pokemon.weight / 10 }} kg</p>
</div>

</div>

<!-- Habilidades -->

<div class="mb-6">

<p class="text-gray-300 mb-2">Habilidades</p>

<span
v-for="ability in pokemon.abilities"
:key="ability.ability.name"
class="inline-block bg-blue-600 px-3 py-1 rounded-full text-xs mr-2 capitalize"
>
{{ ability.ability.name }}
</span>

</div>

<!-- Stats -->

<div class="text-left mb-6">

<p class="text-gray-300 mb-2 text-center">Stats</p>

<div
v-for="stat in pokemon.stats"
:key="stat.stat.name"
class="mb-2"
>

<div class="flex justify-between text-xs capitalize">
<span>{{ stat.stat.name }}</span>
<span>{{ stat.base_stat }}</span>
</div>

<div class="w-full bg-gray-700 rounded h-2">

<div
class="bg-yellow-400 h-2 rounded"
:style="{ width: stat.base_stat + '%' }"
></div>

</div>

</div>

</div>

<button
@click="back"
class="mt-4 bg-yellow-400 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-300 transition"
>
Volver
</button>

</div>

</div>

</template>