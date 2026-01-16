<template>
  <div class="metrics-container" v-loading="loading">
    <h2 class="title">{{ title }}</h2>
    <div class="metric-list">
      <div class="metric-item" v-for="item in metricsList" :key="item.label">
        <div class="metric-label">{{ item.label }}</div>
        <div class="metric-value">{{ item.value }}</div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { analysisService } from '@/api/services/analysis';
import { createMetricsList, DateVo, Metrics } from '@/models';
import { computed, onMounted, ref, watch } from 'vue';
const props = defineProps({
  title: {
    default: '访问量统计',
  },
  dateVo: {
    default: () => new DateVo(),
  },
  host: {
    default: () => '' as string,
  },
});

const loading = ref(false);

const metrics = ref<Metrics>(new Metrics());
const metricsList = computed(() => createMetricsList(metrics.value));

const getMetrics = async () => {
  loading.value = true;
  try {
    metrics.value = await analysisService.getMetrics(props.dateVo.range, props.host);
  } finally {
    loading.value = false;
  }
};

watch(
  () => props.dateVo,
  () => {
    getMetrics();
  },
);
watch(
  () => props.host,
  () => {
    getMetrics();
  },
);



onMounted(async () => {
  getMetrics();
});
</script>
<style lang="scss" scoped>
.title {
  font-size: 16px;
  text-align: center;
  margin-bottom: 16px;
}

.metric-list {
  display: flex;
  flex-wrap: wrap;
  padding: 0 12px;
  gap: 24px;
}

.metric-item {
  width: 150px;
}
.metric-label {
  font-size: 14px;
  color: #4b4b4b;
  font-weight: bold;
}
.metric-value {
  font-weight: bold;
  font-size: 36px;
  color: #2c2c2c;
}
</style>
