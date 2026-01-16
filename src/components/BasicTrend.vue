<template>
  <div class="basic-trend">
    <div class="title">{{ title }}</div>
    <div class="trend-content" @mouseout="handleMouseOut">
      <div class="trend-row">
        <div class="trend-total">
          <div class="trend-total-label">浏览量</div>
          <div class="trend-total-value">{{ totalPageView }}</div>
        </div>
        <div class="trend-chart">
          <AreaChart :data="pvData" :xLabels="xLabels" />
        </div>
      </div>
      <div class="trend-row">
        <div class="trend-total">
          <div class="trend-total-label">访客</div>
          <div class="trend-total-value">{{ totalVisitor }}</div>
        </div>
        <div class="trend-chart">
          <AreaChart :data="uvData" :xLabels="xLabels" />
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { analysisService } from '@/api/services/analysis';
import AreaChart from '@/components/AreaChart.vue';
import { DateVo } from '@/models';
import { emitter } from '@/utils/mitter';
import { computed, onMounted, ref, watch } from 'vue';
const props = defineProps({
  title: {
    default: '',
  },
  dateVo: {
    default: () => new DateVo(),
  },
  host: {
    default: () => '' as string,
  },
});
const pvData = ref<number[]>([]);
const uvData = ref<number[]>([]);
const xLabels = ref<string[]>([]);

const getTrendData = () => {
  analysisService.getPvuv(props.dateVo.level, props.dateVo.range, props.host).then(res => {
    pvData.value = res.map(item => item.pv);
    uvData.value = res.map(item => item.uv);
    xLabels.value = res.map(item => item.x);
  });
};
const totalPageView = computed(() => pvData.value.reduce((a, b) => a + b, 0));
const totalVisitor = computed(() => uvData.value.reduce((a, b) => a + b, 0));

const handleMouseOut = () => {
  emitter.emit('mouseOut');
};

watch(
  () => props.dateVo,
  () => {
    getTrendData();
  },
);
watch(
  () => props.host,
  () => {
    getTrendData();
  },
);
onMounted(() => {
  getTrendData();
});
</script>
<style lang="scss" scoped>
.title {
  font-size: 16px;
  text-align: center;
  margin-bottom: 16px;
  font-weight: bold;
}
.trend-row {
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 16px;
  .trend-total {
    width: 50px;
  }
  .trend-total-label {
    color: #4b4b4b;
    font-weight: bold;
    font-size: 14px;
  }
  .trend-total-value {
    font-weight: bold;
    font-size: 24px;
  }
  .trend-chart {
    width: calc(100% - 50px);
  }
}
@media screen and (max-width: 960px) {
  .trend-row {
    .trend-total {
      display: none;
    }
    .trend-chart {
      width: 100%;
    }
  }
}
</style>
