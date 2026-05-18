declare module "function-plot" {
  interface FunctionPlotDatum {
    color?: string;
    fn: string;
    graphType?: "polyline" | "scatter";
    range?: [number, number];
  }

  interface FunctionPlotOptions {
    data: FunctionPlotDatum[];
    disableZoom?: boolean;
    grid?: boolean;
    height?: number;
    target: HTMLElement;
    width?: number;
    xAxis?: { domain?: [number, number]; label?: string };
    yAxis?: { domain?: [number, number]; label?: string };
  }

  export default function functionPlot(options: FunctionPlotOptions): unknown;
}
