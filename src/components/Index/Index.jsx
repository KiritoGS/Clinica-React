import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import Base from '../Layout/base';

const Index = ({ 
  statsData = {
    diagnosticos: { value: 15, change: 3.48 },
    sintomas: { value: 7, change: 3.48 },
    pacientes: { value: 25, change: 3.48 },
    consultas: { value: 10, change: 3.48 }
  },
  pieChartData = {
    labels: ["Masculino", "Femenino"],
    data: [25, 17],
    colors: ["#3b82f6", "#ff00e4"]
  },
  barChartData = {
    labels: ["17 años", "18 años", "19 años", "20 años", "21 años", "22 años", "23 años", "24 años", "25 años"],
    data: [25, 20, 30, 22, 17, 29, 15, 32, 19]
  }
}) => {
  const pieChartRef = useRef(null);
  const barChartRef = useRef(null);
  const pieChartInstance = useRef(null);
  const barChartInstance = useRef(null);

  const statsCards = [
    {
      title: "Diagnósticos",
      value: statsData.diagnosticos.value,
      change: statsData.diagnosticos.change,
      icon: "fas fa-diagnoses",
      gradient: "bg-gradient-red",
      changeDirection: "up"
    },
    {
      title: "Síntomas",
      value: statsData.sintomas.value,
      change: statsData.sintomas.change,
      icon: "fas fa-heartbeat",
      gradient: "bg-gradient-orange",
      changeDirection: "up"
    },
    {
      title: "Pacientes",
      value: statsData.pacientes.value,
      change: statsData.pacientes.change,
      icon: "fas fa-users",
      gradient: "bg-gradient-green",
      changeDirection: "up"
    },
    {
      title: "Consultas",
      value: statsData.consultas.value,
      change: statsData.consultas.change,
      icon: "fas fa-clinic-medical",
      gradient: "bg-gradient-info",
      changeDirection: "up"
    }
  ];

  // Resto de la lógica de los gráficos igual que antes...
  useEffect(() => {
    if (pieChartRef.current) {
      const ctx = pieChartRef.current.getContext('2d');
      
      if (pieChartInstance.current) {
        pieChartInstance.current.destroy();
      }

      pieChartInstance.current = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: pieChartData.labels,
          datasets: [{
            label: 'Pacientes',
            data: pieChartData.data,
            backgroundColor: pieChartData.colors,
            hoverOffset: 10,
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                padding: 20,
                usePointStyle: true,
                font: { size: 14 }
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const total = context.dataset.data.reduce((a, b) => a + b, 0);
                  const percentage = ((context.parsed / total) * 100).toFixed(1);
                  return `${context.label}: ${context.parsed} (${percentage}%)`;
                }
              }
            }
          }
        }
      });
    }

    return () => {
      if (pieChartInstance.current) {
        pieChartInstance.current.destroy();
      }
    };
  }, [pieChartData]);

  useEffect(() => {
    if (barChartRef.current) {
      const ctx = barChartRef.current.getContext('2d');
      
      if (barChartInstance.current) {
        barChartInstance.current.destroy();
      }

      barChartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: barChartData.labels,
          datasets: [{
            data: barChartData.data,
            backgroundColor: '#FF6347',
            borderColor: '#FF6347',
            borderWidth: 0,
            borderRadius: 0,
            borderSkipped: false,
            barThickness: 35,
            maxBarThickness: 40
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              enabled: true,
              backgroundColor: 'rgba(0,0,0,0.8)',
              titleColor: 'white',
              bodyColor: 'white',
              cornerRadius: 4,
              displayColors: false,
              callbacks: {
                title: function() { return ''; },
                label: function(context) {
                  return `${context.parsed.y} pacientes`;
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: Math.max(...barChartData.data) + 5,
              ticks: {
                stepSize: 10,
                color: '#9CA3AF',
                font: { size: 11, family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
                padding: 8
              },
              grid: { color: '#E5E7EB', lineWidth: 1, drawBorder: false },
              border: { display: false }
            },
            x: {
              ticks: {
                color: '#9CA3AF',
                font: { size: 10, family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
                maxRotation: 45,
                minRotation: 45,
                padding: 8,
                autoSkip: false,
                maxTicksLimit: 20
              },
              grid: { display: false },
              border: { display: false }
            }
          },
          layout: { padding: { top: 10, bottom: 10, left: 10, right: 10 } },
          animation: { duration: 800, easing: 'easeOutQuart' },
          elements: { bar: { borderRadius: 0 } }
        }
      });
    }

    return () => {
      if (barChartInstance.current) {
        barChartInstance.current.destroy();
      }
    };
  }, [barChartData]);

  const breadcrumbs = [
    { label: 'Dashboard', href: '#', icon: 'fas fa-home' },
    { label: 'Inicio', href: '#', active: true }
  ];

  return (
    <Base title="Dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="header pb-6">
          <div className="container-fluid">
            <div className="header-body">
              <div className="row align-items-center py-4 text-right">
                <div className="col-lg-12 col-7">
                  <h6 className="h2 text-black-50 d-inline-block mb-0 text-left">Inicio</h6>
                  <nav aria-label="breadcrumb" className="d-none d-md-inline-block ml-md-4">
                    <ol className="breadcrumb breadcrumb-links breadcrumb-dark">
                      <li className="breadcrumb-item">
                        <a href="#"><i className="fas fa-home"></i></a>
                      </li>
                      {breadcrumbs.map((item, index) => (
                        <li 
                          key={index}
                          className={`breadcrumb-item ${item.active ? 'active' : ''}`}
                          {...(item.active && { 'aria-current': 'page' })}
                        >
                          {item.active ? item.label : <a href={item.href}>{item.label}</a>}
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>
              </div>

              <div className="row">
                {statsCards.map((card, index) => (
                  <div key={index} className="col-xl-3 col-md-6">
                    <div className="card card-stats">
                      <div className="card-body">
                        <div className="row">
                          <div className="col">
                            <h5 className="card-title text-uppercase text-muted mb-0">
                              {card.title}
                            </h5>
                            <span className="h2 font-weight-bold mb-0">{card.value}</span>
                          </div>
                          <div className="col-auto">
                            <div className={`icon icon-shape ${card.gradient} text-white rounded-circle shadow`}>
                              <i className={card.icon}></i>
                            </div>
                          </div>
                        </div>
                        <p className="mt-3 mb-0 text-sm">
                          <span className="text-success mr-2">
                            <i className={`fa fa-arrow-${card.changeDirection}`}></i> {card.change}%
                          </span>
                          <span className="text-nowrap">Desde el último mes</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container-fluid mt--6">
          <div className="row">
            <div className="col-xl-5">
              <div className="card">
                <div className="card-body mb-5">
                  <div className="p-4">
                    <div className="chart" style={{ height: '345px' }}>
                      <h3 className="text-center font-semibold text-gray-700">
                        Distribución de pacientes
                      </h3>
                      <div className="chart-wrapper">
                        <canvas ref={pieChartRef} id="pieChart"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-7">
              <div className="card">
                <div className="card-header bg-transparent">
                  <div className="row align-items-center">
                    <div className="col">
                      <h6 className="text-uppercase text-muted ls-1 mb-1">Estadísticas</h6>
                      <h5 className="h3 mb-0">Total de pacientes por edad</h5>
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="chart-wrapper" style={{ height: '355px' }}>
                    <canvas ref={barChartRef} id="chart-bar" className="chart-canvas"></canvas>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Base>
  );
};

export default Index;