var SelectCareer = document.getElementById("SelectCareer");
var CarrierDisplay = document.getElementById("CareerDisplay");

const careerData = {
    None : { races: 0, wins: 0, podiums: 0, top5: 0 },
    SMRCINGGT7: { races: 110, wins: 1, podiums: 5, top5: 55 },
};

let Default = "Races: 0\nRace wins: 0\nPodiums: 0\nTop 5 Finishes: 0";
let GT7 = "Races: 146\nRace wins: 3\nPodiums: 8\nTop 5 Finishes: 73";

function DisplayCarrier() {
    const selectedCategory = document.getElementById("SelectCareer").value;
  
    const data = careerData[selectedCategory];

    document.getElementById("stat-races").textContent = data.races;
    document.getElementById("stat-wins").textContent = data.wins;
    document.getElementById("stat-podiums").textContent = data.podiums;
    document.getElementById("stat-top5").textContent = data.top5;
};

SelectCareer.addEventListener('change', function(event) {
    DisplayCarrier();
    //console.log(`SelectCareer value changed to ${event.target.value}`);
});

DisplayCarrier();