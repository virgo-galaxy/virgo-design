import { Chart } from '@virgo-design/charts';
import { useTranslation } from 'react-i18next';

export default function OverviewChart({
  data,
  height,
}: {
  data: { label: string; value: number }[];
  height: number;
}) {
  const { t, i18n } = useTranslation();
  return (
    <Chart.Root
      data={data}
      title={t('home.demo.overview')}
      locale={i18n.language}
      height={height}
      animated={false}
    >
      <Chart.Responsive height={height}>
        <Chart.Cartesian>
          <Chart.Grid />
          <Chart.XAxis dataKey="label" />
          <Chart.YAxis domain={[0, 100]} />
          <Chart.Area dataKey="value" name={t('home.demo.activity')} curve="smooth" />
          <Chart.Tooltip />
        </Chart.Cartesian>
      </Chart.Responsive>
    </Chart.Root>
  );
}
