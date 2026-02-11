// crops.js

var addCropBtn = document.getElementById('addCropBtn');

if (addCropBtn) {
  addCropBtn.addEventListener('click', function() {
    var newId = cropsData.length + 1;
    var newCrop = {
      id: newId,
      name: "New Crop",
      type: "Type",
      farm: "Farm X",
      yield: "0kg"
    };
    cropsData.push(newCrop);
    renderCrops();
    alert("New crop added!");
  });
}
