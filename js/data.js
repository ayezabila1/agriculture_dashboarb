// Static Data

const cropsData = [
  {id: 1, name: "Wheat", type: "Grain", farm: "Farm A", yield: "200kg"},
  {id: 2, name: "Rice", type: "Grain", farm: "Farm B", yield: "150kg"},
  {id: 3, name: "Potato", type: "Vegetable", farm: "Farm C", yield: "300kg"},
  {id: 4, name: "Tomato", type: "Vegetable", farm: "Farm B", yield: "120kg"}
];

const farmersData = [
  {id: 1, name: "Arslan Khan", farm: "Farm A", phone: "0321-1234567", crops: ["Wheat","Potato"]},
  {id: 2, name: "Sara Bilal", farm: "Farm B", phone: "0300-9876543", crops: ["Rice","Tomato"]},
  {id: 3, name: "M. Ali", farm: "Farm C", phone: "0333-5556677", crops: ["Potato","Tomato"]},
  {id: 4, name: "Fatima Noor", farm: "Farm A", phone: "0345-7788990", crops: ["Wheat","Rice"]}
];

const reportsData = [
  {id: 1, name: "Monthly Yield", date: "05-Feb-2026", generatedBy: "Ayeza Bilal", status: "Completed"},
  {id: 2, name: "Farmer Activity", date: "04-Feb-2026", generatedBy: "Fatima Khan", status: "Pending"}
];