// GET DOM ELEMETS 
const search = document.getElementById('search');
const submit = document.getElementById('submit');
const generate = document.getElementById('generate');
const resultsheading = document.getElementById('results-heading');
const meals = document.getElementById('meals');
const selectedmeal = document.getElementById('selected-meal');

// function to search the meal using api
function searchMeal(e){
    // prevent form submission and redirect
     e.preventDefault();
     // get  the value from search input feild
     const searchText = search.value;
    // check is search input feild is empty
    if (searchText.trim()){
        // fetch data from api
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
          .then(res => res.json())
          .then(data =>{
            console.log(data);
            // update results heading
            resultsheading.innerHTML = `<h2>Search Results for ${searchText}</h2>`;    
            // check if any meal returned from api
            if (data.meals === null) {
            resultsheading.innerHTML = `<h2> No Results found for ${searchText}</h2>`;
            } else{
                meals.innerHTML = data.meals.map(meal => `
                    <div class="meal">
                      <img  src="${meal.strMealThumb}" alt="${meal.strMeal}" />
                      <div class="meal-info" data-mealID="${meal.idMeal}">
                          <h3>${meal.strMeal}</h3>
                      </div>                    
                      </div>
             `)
               .join('');
            } 
          });
          // clear the search text
          search.value = '';
    } else{
        alert('please enter search keyword');
    }
    // remove previous selected meal info
    selectedmeal.innerHTML = '';

}

// function to get details of selected meal
function getMeal(mealID){
    // fetch details of meal using the mealid 
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
     .then(res => res.json())
     .then(data => {
       const meal = data.meals[0];
       // render in the UI
        displayMealDetails(meal);
      })
} 

// function to render meal details in UI 
function displayMealDetails (meal){ 
   // clear search results 
   meals.innerHTML = '';
   resultsheading.innerHTML = '';
   // array to hold ingredients nd measuremeants
   const Ingredient = [];
   // loop over Ingredient attributes
   for (let  i = 0; i<=20; i++) {
   //check if Ingredient exists
      if( meal[`strIngredient${i}`] ){
        Ingredient.push(`${meal[`strIngredient${i}`]}: ${meal[`strMeasure${i}`]}`);
      } 
    };
   console.log(Ingredient);
   // render data into ui 
   selectedmeal.innerHTML = `
    <div class="seleted-meal-details">
      <h1>${meal.strMeal}</h1>
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="selected-meal-info" >
        ${meal.strCategory ? `<p>${meal.strCategory}</p>`: ''}
        ${meal.strArea ? `<p>${meal.strArea}</p>`: ''}
      </div>
      <div class="seleted-meal-instruction">
         <p>${meal.strInstructions}</p>
         <h3>Ingredients</h3>
         <ul>
              ${Ingredient.map(Ingredient => `<li>${Ingredient}</li>`).join('')}
         </ul>
      </div>
    </div>
   `;
};

// Event listener
// 1. listen for form submit
submit.addEventListener('submit', searchMeal)

// 2. listen for click on meals
meals.addEventListener('click', e => {
  // find and return only if clicked on a meal-info div
  const mealinfo = e.composedPath().find(item => {
     if ( item.classList ) {
          return item.classList.contains('meal-info');
     }
     else{
       return false;
     }
  });
    // check if mealinfo exists
    if (mealinfo) {
       // get the data-maleid attribute
       const mealID = mealinfo.getAttribute('data-mealid');       
       // fetch details of meal 
       getMeal(mealID);
    }
})