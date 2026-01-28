/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function randomChoice(array) {
    const index = Math.floor(Math.random() * array.length);
    return array[index];
}

function randomRate(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** @returns {Freelancer} */
function makeFreelancer() {
    return {
        name: randomChoice(NAMES),
        occupation: randomChoice(OCCUPATIONS),
        rate: randomRate(PRICE_RANGE.min, PRICE_RANGE.max),
    };
}


const freelancers = Array.from({ length: NUM_FREELANCERS }, () => makeFreelancer());

function getAverageRate(freelancerArr) {
  const total = freelancerArr.reduce((sum, f) => sum + f.rate, 0);
  return total / freelancerArr.length;
}

const averageRate = getAverageRate(freelancers);

function FreelancerRow(freelancer) {
  const $tr = document.createElement("tr");

  const $name = document.createElement("td");
  $name.textContent = freelancer.name;

  const $occupation = document.createElement("td");
  $occupation.textContent = freelancer.occupation;

  const $rate = document.createElement("td");
  $rate.textContent = `$${freelancer.rate}/hr`;

  $tr.append($name, $occupation, $rate);
  return $tr;
}

function FreelancerRows(freelancerArr) {
  const $tbody = document.createElement("tbody");

  const rows = freelancerArr.map((f) => FreelancerRow(f));
  $tbody.append(...rows);

  return $tbody;
}

function AverageRate(avg) {
  const $p = document.createElement("p");
  $p.textContent = `The average hourly rate is $${avg.toFixed(2)}.`;
  return $p;
}

function render() {
  const $app = document.querySelector("#app");

}

const $app = document.querySelector("#app");

$app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <div id="AverageRate"></div>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
  `;

  $app.querySelector("#AverageRate").replaceWith(AverageRate(averageRate));
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows(freelancers));


render();