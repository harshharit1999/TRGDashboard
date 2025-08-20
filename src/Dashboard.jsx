import React, { useState, useRef, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Bubble, Pie, Line } from "react-chartjs-2";
import {
  BarChart3,
  TrendingUp,
  Upload,
  Send,
  MessageCircle,
  X,
} from "lucide-react";
import Chatbot from "./Chatbot";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const fileInputRef = useRef(null);

  //  Fetch portfolio data from API
  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await fetch(
          "https://buddy.pharynxai.in/trg.api/api/rag/data"
        );
        const json = await res.json();

        if (json?.data?.[0]?.table_data) {
          const tableData = json.data[0].table_data;

          // Transform table_data into "funds" array
          const funds = [
            "Astra Fund",
            "Orion Fund",
            "Helios Fund",
            "Nifty 50 (Benchmark)",
          ].map((fundName) => {
            const getMetric = (metric) =>
              tableData.find((row) => row.Metric === metric)?.[fundName] ??
              null;

            return {
              name: fundName,
              expectedReturn: parseFloat(getMetric("Expected Return (%)")),
              volatility: parseFloat(getMetric("Volatility (%)")),
              beta: parseFloat(getMetric("Beta")),
              sharpe: parseFloat(getMetric("Sharpe Ratio")),
              alpha: parseFloat(getMetric("Alpha (%)")),
              riskScore: parseFloat(getMetric("Risk Score (1�10)")),
            };
          });

          setPortfolioData({ funds });
        }
      } catch (err) {
        console.error("Error fetching portfolio data:", err);
      }
    };

    fetchPortfolio();
  }, []);

  if (!portfolioData) {
    return <div className="p-6">Loading portfolio data...</div>;
  }

  //  Chart configurations
  const barChartData = {
    labels: portfolioData.funds.map((fund) => fund.name),
    datasets: [
      {
        label: "Expected Return (%)",
        data: portfolioData.funds.map((fund) => fund.expectedReturn),
        backgroundColor: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"],
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const volatilityChartData = {
    labels: portfolioData.funds.map((fund) => fund.name),
    datasets: [
      {
        label: "Volatility (%)",
        data: portfolioData.funds.map((fund) => fund.volatility),
        backgroundColor: ["#DC2626", "#EA580C", "#CA8A04", "#16A34A"],
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const bubbleChartData = {
    datasets: [
      {
        label: "Risk vs Return Analysis",
        data: portfolioData.funds.map((fund) => ({
          x: fund.volatility,
          y: fund.expectedReturn,
          r: fund.riskScore * 3,
        })),
        backgroundColor: ["#3B82F650", "#10B98150", "#8B5CF650", "#F59E0B50"],
        borderColor: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"],
        borderWidth: 2,
      },
    ],
  };

  const pieChartData = {
    labels: portfolioData.funds.map((fund) => fund.name),
    datasets: [
      {
        data: [25, 30, 35, 10], // TODO: replace with real allocation if API gives it
        backgroundColor: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"],
        borderWidth: 0,
      },
    ],
  };

  const lineChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: portfolioData.funds.map((fund, index) => ({
      label: fund.name,
      data: [
        100,
        100 + fund.expectedReturn * 0.5,
        100 + fund.expectedReturn * 0.8,
        100 + fund.expectedReturn * 1.2,
        100 + fund.expectedReturn * 1.5,
        100 + fund.expectedReturn,
      ],
      borderColor: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"][index],
      backgroundColor: ["#3B82F650", "#10B98150", "#8B5CF650", "#F59E0B50"][
        index
      ],
      tension: 0.4,
      fill: false,
    })),
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
  };

  const handleSendMessage = () => {
    console.log("Message Sent");
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                TRG Risk Analytics Dashboard
              </h1>
              <p className="text-sm text-gray-600">
                Comprehensive risk and performance analysis
              </p>
            </div>
          </div>
          {/* <div className="flex items-center space-x-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="h-4 w-4" />
              <span>Upload Data</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              // onChange={handleFileUpload}
              className="hidden"
              accept=".csv,.json,.xlsx"
            />
          </div> */}
        </div>
      </div>

      {/* Portfolio Overview Cards */}
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">
            Portfolio Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {portfolioData.funds.map((fund, index) => (
            <div
              key={fund.name}
              className="bg-white rounded-lg shadow-lg p-6 border-l-4"
              style={{
                borderLeftColor: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"][
                  index
                ],
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-700">{fund.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  Risk: {fund.riskScore}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Expected Return</span>
                  <span
                    className="font-bold text-lg"
                    style={{
                      color: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"][
                        index
                      ],
                    }}
                  >
                    {fund.expectedReturn}%
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Volatility</span>
                  <span className="text-sm font-medium text-gray-700">
                    {fund.volatility}%
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
                  <div className="text-center">
                    <div className="text-xs text-gray-500">Sharpe</div>
                    <div className="font-medium text-sm">{fund.sharpe}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-500">Beta</div>
                    <div className="font-medium text-sm">{fund.beta}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-500">Alpha</div>
                    <div className="font-medium text-sm">{fund.alpha}%</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 p-6 flex-1">
        {/* Graphs Section */}
        <div className="w-full space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Expected Returns Comparison
              </h3>
              <div className="h-64">
                <Bar data={barChartData} options={chartOptions} />
              </div>
            </div>

            {/* Volatility Bar Chart - Replaces Pie Chart */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Volatility Comparison
              </h3>
              <div className="h-64">
                <Bar
                  data={volatilityChartData}
                  options={{
                    ...chartOptions,
                    scales: {
                      y: {
                        beginAtZero: true,
                        title: {
                          display: true,
                          text: "Volatility (%)",
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Bubble Chart */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Risk vs Return Analysis
              </h3>
              <div className="h-64">
                <Bubble
                  data={bubbleChartData}
                  options={{
                    ...chartOptions,
                    scales: {
                      x: { title: { display: true, text: "Volatility (%)" } },
                      y: {
                        title: { display: true, text: "Expected Return (%)" },
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Line Chart */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Performance Trend
              </h3>
              <div className="h-64">
                <Line data={lineChartData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>
        {/* Floating Button */}
        <div className="fixed bottom-6 right-6">
          <button
            onClick={() => setIsChatOpen((prev) => !prev)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition"
          >
            {isChatOpen ? (
              <>
                <X className="h-5 w-5" />
                <span>Close</span>
              </>
            ) : (
              <>
                <MessageCircle className="h-5 w-5" />
                <span>Need a hand ?</span>
              </>
            )}
          </button>
        </div>

        {/* Overlay when chatbot is open */}
        {isChatOpen && (
          <div className="fixed inset-0 bg-black/50 z-40" />
        )}
        {/* Chatbot popup */}
        {isChatOpen && (
          <div className="fixed bottom-20 right-6 w-96 h-[500px] z-50">
            <Chatbot onClose={() => setIsChatOpen(false)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
