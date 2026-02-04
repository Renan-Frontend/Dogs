import React from 'react';
import styles from './UserStatsGraph.module.css';
import {
  PieChart,
  Pie,
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { ResponsiveContainer } from 'recharts';

const UserStatsGraphs = ({ data }) => {
  const [graph, setGraph] = React.useState([]);
  const [total, setTotal] = React.useState(0);

  React.useEffect(() => {
    const graphData = data.map((item) => {
      return {
        name: item.title, // <-- x -> name
        value: Number(item.acessos), // <-- y -> value
      };
    });

    setTotal(
      data.map(({ acessos }) => Number(acessos)).reduce((a, b) => a + b, 0),
    );

    setGraph(graphData);
  }, [data]);

  return (
    <section className={`${styles.graph} animeLeft`}>
      <div className={`${styles.total} ${styles.graphItem}`}>
        <p>Acessos: {total}</p>
      </div>

      <div className={styles.graphItem}>
        <PieChart
          style={{
            width: '100%',
            maxWidth: '500px',
            maxHeight: '80vh',
            aspectRatio: 1,
          }}
          responsive
        >
          <Pie
            data={graph}
            dataKey="value" // <-- obrigatório
            nameKey="name"
            innerRadius={50}
            outerRadius={100}
            paddingAngle={4} // <-- padding correto
            fill="#8884d8"
            stroke="#fff"
            strokeWidth={2}
            label={({ name }) => name}
            labelLine={false}
          />
        </PieChart>
      </div>

      <div className={styles.graphItem}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={graph}>
            <XAxis dataKey="name" />
            <YAxis width={25} />
            <Tooltip />

            <Bar dataKey="value" fill="#413ea0" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default UserStatsGraphs;
