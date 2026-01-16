import { DateLevel, DateRange, Metrics } from '@/models';

export interface PvUVItem {
  date: string;
  pv: number;
  uv: number;
}

export interface ChartItem {
  x: string;
  pv: number;
  uv: number;
}

export interface TopPageItem {
  url: string;
  pv: number;
  value: number;
  label: string;
}

function formatDate(date: string, dateLevel: DateLevel) {
  if (!date) {
    return '';
  }
  if (dateLevel === DateLevel.HOUR) {
    return date.slice(5, 13) + ':00';
  }
  if (dateLevel === DateLevel.DAY) {
    return date.slice(5, 10);
  }
  return date.slice(0, 8);
}

export class AnalysisService {
  private baseUrl = new URL('/api/datasink/analysis', window.location.href).toString();


  /**
 * 获取所有主机列表
 * @returns 主机列表
 */
  async getHosts(): Promise<string[]> {
    const res = await fetch(`${this.baseUrl}/hosts`).then(r => r.json());
    return (res?.data || []) as string[];
  }
  /**
 * 获取指标数据
 * @param endTime 结束时间，默认当前时间
 * @returns 指标数据
 */
  async getMetrics(dateRange: DateRange, host: string): Promise<Metrics> {
    const url = new URL(`${this.baseUrl}/metrics`);
    url.searchParams.append('start_time', dateRange.startTime.toString());
    url.searchParams.append('end_time', dateRange.endTime.toString());
    url.searchParams.append('host', host);
    const res = await fetch(url.toString()).then(r => r.json());  
    return (res?.data || new Metrics()) as Metrics;
  }

  /**
   * 获取 PVUV 数据
   * @param dateLevel 日期级别，hour 或 day
   * @param endTime 结束时间，默认当前时间
   * @returns PVUV 数据列表
   */
  async getPvuv(dateLevel: DateLevel, dateRange: DateRange, host: string): Promise<ChartItem[]> {
    const url = new URL(`${this.baseUrl}/pvuv`);
    url.searchParams.append('date_level', dateLevel);
    url.searchParams.append('start_time', dateRange.startTime.toString());
    url.searchParams.append('end_time', dateRange.endTime.toString());
    url.searchParams.append('host', host);
    const res = await fetch(url.toString()).then(r => r.json()); 
    const data: PvUVItem[] = res?.data || [];
    return data.map(item => {
      const d: string = item.date || '';
      return {
        pv: item.pv || 0,
        uv: item.uv || 0,
        x: formatDate(d, dateLevel)
      }
    });
  }

  /**
   * 获取 TOP 页面数据
   * @param endTime 结束时间，默认当前时间
   * @returns TOP 页面数据列表
   */
  async getTopPages(dateRange: DateRange, host: string): Promise<TopPageItem[]> {
    const url = new URL(`${this.baseUrl}/top-pages`);
    url.searchParams.append('start_time', dateRange.startTime.toString());
    url.searchParams.append('end_time', dateRange.endTime.toString());
    url.searchParams.append('host', host);
    const res = await fetch(url.toString()).then(r => r.json());
    return (res?.data || []) as TopPageItem[];
  }

  /**
   * 获取 TOP 引用来源数据
   * @param endTime 结束时间，默认当前时间
   * @returns TOP 引用来源数据列表
   */
  async getTopReferers(dateRange: DateRange, host: string): Promise<TopPageItem[]> {
    const url = new URL(`${this.baseUrl}/top-referers`);
    url.searchParams.append('start_time', dateRange.startTime.toString());
    url.searchParams.append('end_time', dateRange.endTime.toString());
    url.searchParams.append('host', host);
    const res = await fetch(url.toString()).then(r => r.json());
    return (res?.data || []) as TopPageItem[];
  }

  /**
 * 获取 TOP 操作系统数据
 * @param endTime 结束时间，默认当前时间
 * @returns TOP 操作系统数据列表
 */
  async getTopOs(dateRange: DateRange, host: string): Promise<TopPageItem[]> {
    const url = new URL(`${this.baseUrl}/top-oses`);
    url.searchParams.append('start_time', dateRange.startTime.toString());
    url.searchParams.append('end_time', dateRange.endTime.toString());
    url.searchParams.append('host', host);
    const res = await fetch(url.toString()).then(r => r.json());
    return (res?.data || []) as TopPageItem[];
  }


  /**
   * 获取 TOP 浏览器数据
   * @param endTime 结束时间，默认当前时间
   * @returns TOP 浏览器数据列表
   */
  async getTopBrowsers(dateRange: DateRange, host: string): Promise<TopPageItem[]> {
    const url = new URL(`${this.baseUrl}/top-browsers`);
    url.searchParams.append('start_time', dateRange.startTime.toString());
    url.searchParams.append('end_time', dateRange.endTime.toString());
    url.searchParams.append('host', host);
    const res = await fetch(url.toString()).then(r => r.json());
    return (res?.data || []) as TopPageItem[];
  }
}

// 导出单例，避免在组件中重复 new
export const analysisService = new AnalysisService();
