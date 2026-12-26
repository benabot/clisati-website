
<script setup lang="ts">
import CommandBlock from '~/components/ui/CommandBlock.vue'
import { distribution, releaseAssetUrl } from '~/data/distribution'
import { dictionaries } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const { install, footer } = dictionaries[props.locale]
const { commands, assets, version, release } = distribution
const archives = {
  'macOS ARM64': assets.archives.macosArm64,
  'macOS AMD64': assets.archives.macosAmd64,
  'Linux ARM64': assets.archives.linuxArm64,
  'Linux AMD64': assets.archives.linuxAmd64,
}
</script>

<template>
  <section id="install" class="container panel installation">
    <h2 id="installation">{{ install.heading }}</h2>
    <p class="lead">
      {{ footer.stableRelease }}
      {{ version }} · {{ install.intro }}
    </p>

    <div id="homebrew" class="channel ruled">
      <h3>Homebrew</h3>
      <div>
        <p>{{ install.brew }}</p>
        <CommandBlock :command="commands.homebrew" />
      </div>
    </div>

    <div id="pkg" class="channel ruled">
      <h3>PKG macOS</h3>
      <div>
        <p>{{ install.pkg }}</p>
        <a class="out" :href="releaseAssetUrl(assets.pkg)">{{ install.downloadPkg }}</a>
        <CommandBlock :command="`shasum -a 256 ${assets.pkg}`" />
      </div>
    </div>

    <div id="archives" class="channel ruled">
      <h3>Archives</h3>
      <div>
        <p>{{ install.archives }}</p>
        <div class="cluster">
          <a
            v-for="(file, label) in archives"
            :key="file"
            class="out"
            :href="releaseAssetUrl(file)"
            :data-analytics-event="`download-${label.toLowerCase().replace(' ', '-')}`"
          >
            {{ label }}
          </a>
          <a
            class="out"
            :href="releaseAssetUrl(assets.checksums)"
            data-analytics-event="download-checksums"
          >
            {{ install.checksums }}
          </a>
        </div>
      </div>
    </div>

    <div id="debian" class="channel ruled">
      <h3>{{ install.packages }}</h3>
      <div>
        <p>{{ install.apt }}</p>
        <div v-for="(file, cpu) in assets.debian" :key="file" class="cluster">
          <a
            class="out"
            :href="releaseAssetUrl(file)"
            :data-analytics-event="`download-deb-${cpu}`"
          >
            {{ cpu.toUpperCase() }} .deb
          </a>
          <CommandBlock :command="`sudo apt install ./${file}`" />
        </div>
      </div>
    </div>

    <div id="source" class="channel ruled">
      <h3>{{ install.build }}</h3>
      <div>
        <p>{{ install.clone }} <code>{{ version }}</code>. {{ install.verify }}</p>
        <CommandBlock :command="commands.source" />
      </div>
    </div>

    <div id="go" class="channel ruled">
      <h3>{{ install.goTitle }}</h3>
      <div>
        <p>{{ install.go }}</p>
        <CommandBlock :command="commands.go" />
      </div>
    </div>

    <div class="first-session">
      <h3>{{ install.start }}</h3>
      <p>{{ install.launch }}</p>
      <div class="cluster">
        <CommandBlock command="clisati --version" />
        <CommandBlock command="clisati" />
        <CommandBlock command="clisati train" />
        <a class="out" :href="release.url">{{ install.release }}</a>
      </div>
    </div>
  </section>
</template>
