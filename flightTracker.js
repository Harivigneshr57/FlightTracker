
const apiKey = "786594eda617e313b34a2fbd04a89597";
const url = `https://api.aviationstack.com/v1/flights?access_key=${apiKey}`;

let flightDatas;

window.onload = () => {
    document.querySelector(".nav").children[0].style.cssText = "background-color:#569CF9; color:white;";
    document.querySelector(".nav").children[1].style.cssText = "background-color:; color:#94A3B8;";
}
document.querySelector(".nav").children[1].addEventListener("click", () => {
    document.querySelector(".nav").children[1].style.cssText = "background-color:#569CF9; color:white;";
    document.querySelector(".nav").children[0].style.cssText = "background-color:; color:#94A3B8;";
    fetch(url)
        .then(response => response.json())
        .then(data => {
            flightDatas = data;
            return data;
        })
        .catch(err => {
            console.error(err);
        });
    document.querySelector(".flights").innerHTML = "";
    document.querySelector(".about").style.display = "none";
    document.querySelector("footer").style.display = "none";
    document.querySelector(".flightSearch").style.display = "none";
    document.querySelector(".sec4").style.display = "block";
    setTimeout(() => {
        divs();
    }, 6000)
})
document.querySelector(".nav").children[0].addEventListener("click", () => {
    document.querySelector(".nav").children[0].style.cssText = "background-color:#569CF9; color:white;";
    document.querySelector(".nav").children[1].style.cssText = "background-color:; color:#94A3B8;";
    document.querySelector(".about").style.display = "flex";
    document.querySelector(".flightSearch").style.display = "flex";
    document.querySelector("footer").style.display = "flex";
    document.querySelector(".flights").style.display = "none";
    document.querySelectorAll(".planeDetails").forEach(div => div.remove());
});

function CreateDiv(flightName, flightno, takeOfPlace, iata1, arrivalPlace, iata2, takeOfTime, arrivalTime) {
    this.flightName = flightName;
    this.flightno = flightno;
    this.takeOfPlace = takeOfPlace;
    this.iata1 = iata1;
    this.iata2 = iata2;
    this.arrivalPlace = arrivalPlace;
    this.takeOfTime = takeOfTime;
    this.arrivalTime = arrivalTime;
}


function divs() {
    let Divs = [];
    console.log("hi");
    for (let i = 0; i < flightDatas.data.length; i++) {
        console.log("hi");
        let d = flightDatas.data[i];

        let depTime = d.departure.scheduled?.substring(11, 16);
        let arrTime = d.arrival.scheduled?.substring(11, 16);

        Divs.push(new CreateDiv(
            d.airline.name ? d.airline.name : "Unknown Airline",
            d.flight.iata ? d.flight.iata : "Unknown",
            d.departure.airport ? d.departure.airport : "Unknown",
            d.departure.iata ? d.departure.iata : "--",
            d.arrival.airport ? d.arrival.airport : "Unknown",
            d.arrival.iata ? d.arrival.iata : "--",
            depTime,
            arrTime
        ));
    }
    create(Divs);
}

function create(Divs) {
    document.querySelector(".sec4").style.display = "none";
    document.querySelector(".flights").style.display = "flex";
    document.querySelector("footer").style.display = "none";
    for (let val of Divs) {
        document.querySelector(".flights").insertAdjacentHTML("afterbegin", `<div class = "planeDetails flex">
        <div class = "flighthead flex">
            <div class = "aboutPlane flex">
                <div class = "flight2">
                    <h4>${val.flight != null ? val.flightno[0] + val.flightno[1] : "AA"}</h4>
                </div>
                <div class = "flightData">
                    <h3>${val.flightno}</h3>
                    <h6>${val.flightName}</h6>
                </div>
            </div>
            <div class="timing">
                <h3>On Time</h3>
            </div>
        </div>
        <hr id="hr">
        <div class = "flightbody flex">
            <div class = "takeOf">
                <h2>${val.iata1}</h2>     
                <h6>${val.takeOfPlace}</h6>   
            </div>
            <div class = "planeDir flex">
                <hr class = "hr">
                <i class="fas fa-plane"></i>
                <hr class = "hr">
            </div>
            <div class = "arrival">
                <h2>${val.iata2}</h2>
                <h6>${val.arrivalPlace}</h6>
            </div>
        </div>
        <div class = "flightfoot flex">
            <div class = "Time flex">
                <h6>Departure</h6>
                <h2>${val.takeOfTime}</h2>
            </div>
            <div class = "Time flex">
                <h6>Duration</h6>
                <h2>${customTimeDiff(val.takeOfTime, val.arrivalTime)}</h2>
            </div>
            <div class = "Time flex">
                <h6>Arrival</h6>
                <h2>${val.arrivalTime}</h2>
            </div>        
        </div>
            </div>`);
    }
    document.querySelector("#check").disable = false;
    document.querySelector("#check").style.cursor = "pointer";
}

function customTimeDiff(t1, t2) {
    let [h1, m1] = t1.split(":").map(Number);
    let [h2, m2] = t2.split(":").map(Number);
    let total1 = h1 * 60 + m1;
    let total2 = h2 * 60 + m2;
    if (total2 < total1)
        total2 += 24 * 60;
    let diff = total2 - total1;
    let hours = Math.floor(diff / 60);
    let minutes = diff % 60;
    return `${hours}:${minutes.toString().padStart(2, "0")}`;
}

document.querySelector("#check").addEventListener("click", function () {
    document.querySelector(".flights").innerHTML = "";
    let flight = true;
    let input = document.querySelector("#input").value.trim().toUpperCase();
    if (input != 0) {
        document.querySelector("#check").disable = true;
        document.querySelector("#check").style.cursor = "not-allowed";
        fetch(url + `&flight_iata=${input}`)
            .then(response => response.json())
            .then(datas => {
                console.log(datas.data.length == 0)
                if (datas.data.length == 0) {
                    flight = false;
                }
                console.log(flight)
                flightDatas = datas;
                showFlight(flight);
                return datas;

            })
            .catch(err => {
                console.log(err);
                showFlight(flight);
                flight = false;
            });
    }
    else {
        document.querySelector("#check").disable = false;
        document.querySelector("#check").style.cursor = "pointer";
    }
})


function showFlight(flight) {
    if (flight) {
        document.querySelector(".sec4").style.display = "block";
        document.querySelector("footer").style.display = "none";
        setTimeout(() => {
            divs();
        }, 5000)
    }
    else {
        document.querySelector("#check").disable = false;
        document.querySelector("#check").style.cursor = "pointer";
        document.querySelector("footer").style.display = "flex";
        document.querySelector("footer").children[0].classList.remove('fa-plane');
        document.querySelector("footer").children[0].classList.add('fa-plane-slash');
        document.querySelector("footer").children[1].innerText = "No Flight Availble at this Number!!";
        document.querySelector("footer").children[2].innerText = "Enter a correct flight number above to get started";
        document.querySelector(".flights").style.display = "none";
    }
}