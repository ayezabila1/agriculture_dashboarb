// charts.js

if (typeof Chart !== 'undefined') {

  // Bar chart: Crop yield per crop
  var barCtx = document.getElementById('barChart');
  if (barCtx) {
    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: cropsData.map(function(c){ return c.name; }),
        datasets: [{
          label: 'Yield (kg)',
          data: cropsData.map(function(c){ return parseInt(c.yield.replace(/[^\d]/g, '')); }),
          backgroundColor: 'rgba(40, 167, 69, 0.7)'
        }]
      },
      options: { responsive: true }
    });
  }

  // Pie chart: Distribution of crops
  var pieCtx = document.getElementById('pieChart');
  if (pieCtx) {
    new Chart(pieCtx, {
      type: 'pie',
      data: {
        labels: cropsData.map(function(c){ return c.name; }),
        datasets: [{
          label: 'Yield Distribution',
          data: cropsData.map(function(c){ return parseInt(c.yield.replace(/[^\d]/g, '')); }),
          backgroundColor: ['#28a745','#ffc107','#17a2b8','#dc3545']
        }]
      },
      options: { responsive: true }
    });
  }
}

