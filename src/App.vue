<template>
  <div>
    <div class="tool-container">
      <select v-model="host" class="tool-select">
        <option class="tool-select-option" v-for="item in hosts" :key="item" :value="item">{{ item }}</option>
      </select>
      <DatePicker title="选择日期" @change="onDateChange" />
    </div>
    <div class="grid-container" v-if="host">
      <div class="box box-metrics">
        <Metrics title="访问量统计" :dateVo="dateVo" :host="host" />
      </div>
      <div class="box box-area-chart">
        <BasicTrend title="访问量趋势" :dateVo="dateVo" :host="host" />
      </div>
      <div class="box box-top-pages">
        <TopPages title="页面 Top10" type="url" :dateVo="dateVo" :host="host" />
      </div>
      <div class="box box-top-referers">
        <TopPages title="来源 Top10" type="referrer" :dateVo="dateVo" :host="host" />
      </div>
      <div class="box box-top-oses">
        <TopPages title="操作系统 Top10" type="os" :dateVo="dateVo" :host="host" />
      </div>
      <div class="box box-top-browsers">
        <TopPages title="浏览器 Top10" type="browser" :dateVo="dateVo" :host="host" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import BasicTrend from './components/BasicTrend.vue';
import DatePicker from './components/DatePicker.vue';
import Metrics from './components/Metrics.vue';
import TopPages from './components/TopPages.vue';
import { DateVo } from './models';
import { analysisService } from './api/services/analysis';

const dateVo = ref(new DateVo());
const onDateChange = (value: DateVo) => {
  dateVo.value = value;
};
const host = ref('');
const hosts = ref<string[]>([]);

const getHosts = async () => {
  hosts.value = await analysisService.getHosts();
  host.value = hosts.value[0] || '';
};

onMounted(async () => {
  await getHosts();
});
</script>

<style lang="scss" scoped>
.tool-container {
  width: 100%;
  max-width: 1280px;
  margin: 12px auto 12px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.tool-select {
  width: 240px;
}

.tool-select-option {
  width: 220px;
}

.grid-container {
  width: 100%;
  max-width: 1280px;
  margin: 12px auto 12px;
  display: grid;
  grid-column-gap: 20px;
  grid-row-gap: 20px;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(100px, auto);
}

.grid-container .box {
  padding: 10px;
  border-radius: 10px;
  border: 2px solid #ededed;
  grid-column: span 1;
  grid-row: span 1;
  border-color: #3eaf7c;
}

.grid-container .box.box-area-chart,
.grid-container .box.box-metrics {
  grid-column: span 12;
  grid-row: span 1;
}

.grid-container .box.box-top-pages,
.grid-container .box.box-top-referers,
.grid-container .box.box-top-oses,
.grid-container .box.box-top-browsers {
  grid-column: span 6;
  grid-row: span 4 auto;
}

@media screen and (max-width: 960px) {
  .tool-container {
    flex-wrap: wrap;
  }
  .grid-container .box.box-top-pages,
  .grid-container .box.box-top-referers,
  .grid-container .box.box-top-oses,
  .grid-container .box.box-top-browsers {
    grid-column: span 12;
  }
}
</style>
