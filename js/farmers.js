// farmers.js

var addFarmerBtn = document.getElementById('addFarmerBtn');

if (addFarmerBtn) {
  addFarmerBtn.addEventListener('click', function () {

    var newId = farmersData.length + 1;

    var newFarmer = {
      id: newId,
      name: "New Farmer",
      farm: "Farm X",
      phone: "0300-0000000",
      crops: ["Wheat"]
    };

    farmersData.push(newFarmer);

    if (typeof renderFarmers === "function") {
      renderFarmers();
    }

    alert("New farmer added successfully!");
  });
}
