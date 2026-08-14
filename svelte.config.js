import sveltePreprocess from 'svelte-preprocess'
import node from '@sveltejs/adapter-node'
import vercel from '@sveltejs/adapter-vercel'

const isVercelBuild = !!process.env.VERCEL

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: [
    sveltePreprocess({
      postcss: true,
    }),
  ],

  kit: {
    adapter: isVercelBuild ? vercel() : node(),
  },
}

export default config
