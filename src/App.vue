<script setup lang="ts">
import { useSiteStore } from '@/store/siteStore'

onLaunch(() => {
  // 加载站点信息
  const siteStore = useSiteStore()
  siteStore.fetchSiteInfo()
})
</script>

<style lang="scss">
.page-wraper {
  min-height: calc(100vh - var(--window-top));
  box-sizing: border-box;
  background: #f9f9f9;
}

.wot-theme-dark.page-wraper {
  background: #222;
}
</style>
