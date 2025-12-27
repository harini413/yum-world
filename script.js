function searchFood() {
  let foodName = document.getElementById("searchInput").value.trim();

  if(foodName === "") {
    alert("Please type a food name!");
    return;
  }

  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${foodName}`)
    .then(response => response.json())
    .then(data => {
      let resultDiv = document.getElementById("result");
      resultDiv.innerHTML = "";  // Clear previous results

      if (data.meals) {
        let meal = data.meals[0];
        resultDiv.innerHTML = `
          <h2>${meal.strMeal}</h2>
          <img src="${meal.strMealThumb}">
          <p>${meal.strInstructions}</p>
        `;
      } else {
        resultDiv.innerHTML = "<p>No food found. Try another name.</p>";
      }
    })
    .catch(error => {
      console.log("Error:", error);
      alert("Something went wrong. Try again!");
    });
}