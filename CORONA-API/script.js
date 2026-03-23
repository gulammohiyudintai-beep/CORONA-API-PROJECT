 let allStates = [];

    function fetchData() {
      fetch("https://api.rootnet.in/covid19-in/stats/latest")
        .then(res => res.json())
        .then(data => {
          allStates = data.data.regional;
          showData(allStates);
        });
    }

    fetchData();

    function filterData() {
      let value = document.getElementById("search").value.toLowerCase();

      let filtered = allStates.filter(el =>
        el.loc.toLowerCase().includes(value)
      );

      showData(filtered);
    }

    function showData(states) {
      let container = document.getElementById("container");
      container.innerHTML = "";

      states.forEach(el => {
        let div = document.createElement("div");
        div.className = "box";

        div.innerHTML = `
          <h3>${el.loc}</h3>
          <p>Confirmed: ${el.totalConfirmed}</p>
          <p>Recovered: ${el.discharged}</p>
          <p>Deaths: ${el.deaths}</p>
        `;

        container.appendChild(div);
      });
    }