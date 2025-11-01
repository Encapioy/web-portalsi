import axios from 'axios'

export default defineNuxtPlugin(() => {
  const api = axios.create({
    baseURL: 'https://api-new.portalsi.com/', // ganti sesuai API kamu
    timeout: 10000,
  })

  return {
    provide: {
      axios: api,
    },
  }
})
