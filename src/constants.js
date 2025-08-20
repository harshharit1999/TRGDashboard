
  //  Chart configurations
  export const barChartData = {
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

  export const bubbleChartData = {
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

 export const pieChartData = {
    labels: portfolioData.funds.map((fund) => fund.name),
    datasets: [
      {
        data: [25, 30, 35, 10], // TODO: replace with real allocation if API gives it
        backgroundColor: ["#3B82F6", "#10B981", "#8B5CF6", "#F59E0B"],
        borderWidth: 0,
      },
    ],
  };

 export const lineChartData = {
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

 export const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
  };