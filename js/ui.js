// ui.js
(function () {

  // ===== CROPS =====
  window.renderCrops = function () {
    var tbody = document.getElementById('crops-section');
    if (!tbody || typeof cropsData === 'undefined') return;

    tbody.innerHTML = '';

    for (var i = 0; i < cropsData.length; i++) {
      var crop = cropsData[i];
      tbody.innerHTML += `
        <tr>
          <td>${crop.id}</td>
          <td>${crop.name}</td>
          <td>${crop.type}</td>
          <td>${crop.farm}</td>
          <td>${crop.yield}</td>
          <td>
            <button class="btn btn-sm btn-primary">Edit</button>
            <button class="btn btn-sm btn-danger">Delete</button>
          </td>
        </tr>
      `;
    }
  };

  // ===== FARMERS =====
  function renderFarmers() {
    var tbody = document.getElementById('farmers-section');
    if (!tbody || typeof farmersData === 'undefined') return;

    tbody.innerHTML = '';

    for (var i = 0; i < farmersData.length; i++) {
      var farmer = farmersData[i];
      tbody.innerHTML += `
        <tr>
          <td>${farmer.id}</td>
          <td>${farmer.name}</td>
          <td>${farmer.farm}</td>
          <td>${farmer.phone}</td>
          <td>${farmer.crops.join(', ')}</td>
          <td>
            <button class="btn btn-sm btn-primary">Edit</button>
            <button class="btn btn-sm btn-danger">Delete</button>
          </td>
        </tr>
      `;
    }
  }

  // ===== REPORTS =====
  function renderReports() {
    var tbody = document.getElementById('reports-section');
    if (!tbody || typeof reportsData === 'undefined') return;

    tbody.innerHTML = '';

    for (var i = 0; i < reportsData.length; i++) {
      var report = reportsData[i];
      tbody.innerHTML += `
        <tr>
          <td>${report.id}</td>
          <td>${report.name}</td>
          <td>${report.date}</td>
          <td>${report.generatedBy}</td>
          <td>${report.status}</td>
        </tr>
      `;
    }
  }

  // ===== DASHBOARD CARDS =====
  function renderDashboardCards() {
    if (typeof cropsData === 'undefined' || typeof farmersData === 'undefined') return;

    var totalCrops = document.getElementById('total-crops');
    var totalFarms = document.getElementById('total-farms');
    var totalFarmers = document.getElementById('total-farmers');
    var totalYield = document.getElementById('total-yield');

    if (totalCrops) totalCrops.textContent = cropsData.length;

    if (totalFarms) {
      var farms = [];
      for (var i = 0; i < cropsData.length; i++) {
        if (farms.indexOf(cropsData[i].farm) === -1) {
          farms.push(cropsData[i].farm);
        }
      }
      totalFarms.textContent = farms.length;
    }

    if (totalFarmers) totalFarmers.textContent = farmersData.length;

    if (totalYield) {
      var sum = 0;
      for (var i = 0; i < cropsData.length; i++) {
        sum += parseInt(cropsData[i].yield.replace(/[^\d]/g, ''), 10);
      }
      totalYield.textContent = sum + 'kg';
    }
  }

  // ===== INIT =====
  document.addEventListener('DOMContentLoaded', function () {
    window.renderCrops();
    renderFarmers();
    renderReports();
    renderDashboardCards();
  });

})();
