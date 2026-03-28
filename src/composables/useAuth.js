// src/composables/useAuth.js
import { ref, computed } from 'vue'
import { supabase } from '@/supabase'

// Estado GLOBAL
const _user = ref(null)
const _loading = ref(true)

export function useAuth() {
  const isAuthenticated = computed(() => !!_user.value)
  const user = computed(() => _user.value)
  const loading = computed(() => _loading.value)

  // 🔹 Inicializa sesión (IMPORTANTE)
  const init = async () => {
    const { data } = await supabase.auth.getSession()

    _user.value = data.session?.user || null
    _loading.value = false
  }

  // 🔹 Escucha cambios de sesión (login, logout, refresh)
  supabase.auth.onAuthStateChange((event, session) => {
    _user.value = session?.user || null
  })

  // 🔹 Login REAL con Supabase
  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    _user.value = data.user
  }

  // 🔹 Registro
  const register = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) throw error

    _user.value = data.user
  }

  // 🔹 Logout
  const logout = async () => {
    await supabase.auth.signOut()
    _user.value = null
  }

  return {
    user,
    isAuthenticated,
    loading,
    init,
    login,
    register,
    logout,
  }
}