import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { TrendingUp, Award, Clock, Activity } from 'lucide-react';
import { MOCK_HISTORY } from './mlEngine';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AnalyticsView({ darkMode }) {
  
  // 1. Chart configurations based on theme
  const chartColors = darkMode ? {
    primary: 'rgba(249, 115, 22, 0.85)', // flame-DEFAULT
    primaryBorder: '#ea580c',
    primaryGrid: 'rgba(234, 88, 12, 0.1)',
    text: '#fed7aa', // orange-200
    subPrimary: 'rgba(56, 189, 248, 0.7)', // ocean-light
    subPrimaryBorder: '#0ea5e9',
  } : {
    primary: 'rgba(14, 165, 233, 0.85)', // ocean-DEFAULT
    primaryBorder: '#0284c7',
    primaryGrid: 'rgba(14, 165, 233, 0.08)',
    text: '#083344', // cyan-950
    subPrimary: 'rgba(249, 115, 22, 0.7)',
    subPrimaryBorder: '#f97316',
  };

  const lineChartData = {
    labels: MOCK_HISTORY.map(h => h.week),
    datasets: [
      {
        label: 'Overall Readiness score (%)',
        data: MOCK_HISTORY.map(h => h.score),
        borderColor: chartColors.primaryBorder,
        backgroundColor: darkMode ? 'rgba(249, 115, 22, 0.1)' : 'rgba(14, 165, 233, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: chartColors.primaryBorder,
        pointBorderColor: '#fff',
        pointHoverRadius: 6,
        borderWidth: 3,
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: darkMode ? '#1a0b07' : '#ffffff',
        titleColor: darkMode ? '#fed7aa' : '#083344',
        bodyColor: darkMode ? '#fed7aa' : '#083344',
        borderColor: darkMode ? 'rgba(234, 88, 12, 0.3)' : 'rgba(14, 165, 233, 0.3)',
        borderWidth: 1,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: chartColors.text,
          font: {
            family: 'Inter',
            weight: 'bold',
          }
        }
      },
      y: {
        min: 0,
        max: 100,
        grid: {
          color: chartColors.primaryGrid,
        },
        ticks: {
          color: chartColors.text,
          font: {
            family: 'Inter',
            weight: 'bold',
          }
        }
      }
    }
  };

  const barChartData = {
    labels: MOCK_HISTORY.slice(3).map(h => h.week), // Last 4 weeks
    datasets: [
      {
        label: 'Optimal Solutions (%)',
        data: MOCK_HISTORY.slice(3).map(h => h.optimalRate),
        backgroundColor: chartColors.primary,
        borderColor: chartColors.primaryBorder,
        borderWidth: 1.5,
        borderRadius: 6,
      },
      {
        label: 'Coding Speed index',
        data: MOCK_HISTORY.slice(3).map(h => h.codingSpeed),
        backgroundColor: chartColors.subPrimary,
        borderColor: chartColors.subPrimaryBorder,
        borderWidth: 1.5,
        borderRadius: 6,
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: chartColors.text,
          font: {
            family: 'Inter',
            weight: 'bold',
            size: 10
          }
        }
      },
      tooltip: {
        backgroundColor: darkMode ? '#1a0b07' : '#ffffff',
        titleColor: darkMode ? '#fed7aa' : '#083344',
        bodyColor: darkMode ? '#fed7aa' : '#083344',
        borderWidth: 1,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: chartColors.text,
        }
      },
      y: {
        min: 0,
        max: 100,
        grid: {
          color: chartColors.primaryGrid,
        },
        ticks: {
          color: chartColors.text,
        }
      }
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. STATS METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3.5 bg-sky-500/10 dark:bg-orange-500/10 rounded-xl text-2xl text-ocean dark:text-flame-light shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-wider">Total Submissions</p>
            <p className="text-2xl font-display font-extrabold text-cyan-950 dark:text-white mt-0.5">54 Solutions</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3.5 bg-sky-500/10 dark:bg-orange-500/10 rounded-xl text-2xl text-ocean dark:text-flame-light shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-wider">Solutions Optimized</p>
            <p className="text-2xl font-display font-extrabold text-cyan-950 dark:text-white mt-0.5">38 Optimal</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3.5 bg-sky-500/10 dark:bg-orange-500/10 rounded-xl text-2xl text-ocean dark:text-flame-light shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-wider">Avg Diagnostic Latency</p>
            <p className="text-2xl font-display font-extrabold text-cyan-950 dark:text-white mt-0.5">420 ms</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3.5 bg-sky-500/10 dark:bg-orange-500/10 rounded-xl text-2xl text-ocean dark:text-flame-light shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-wider">Weakness Clear Rate</p>
            <p className="text-2xl font-display font-extrabold text-cyan-950 dark:text-white mt-0.5">82.5% Success</p>
          </div>
        </div>
      </div>

      {/* 2. PROGRESSION CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Line graph */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-[360px]">
          <div className="mb-4">
            <h3 className="text-md font-display font-bold">Interview Readiness progression</h3>
            <p className="text-xs text-cyan-800/70 dark:text-orange-200/60">Historical rise of code metrics over 7 weeks.</p>
          </div>
          
          <div className="flex-1 min-h-0 relative">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>

        {/* Bar Graph */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-[360px]">
          <div className="mb-4">
            <h3 className="text-md font-display font-bold">Weekly parameter comparisons</h3>
            <p className="text-xs text-cyan-800/70 dark:text-orange-200/60">Correlation of optimal solutions and coding speed index.</p>
          </div>
          
          <div className="flex-1 min-h-0 relative">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
