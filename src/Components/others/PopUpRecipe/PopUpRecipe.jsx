// import React, { useState } from "react";
// import Styles from "./PopUpRecipe.module.css";
// import styled from "styled-components";
// const PoPUpRecipecard = ({ RecipeId, Recipes, setIscliked }) => {
// //    console.log(Recipes.length);
     
//    const [IngredentContainer , setIngredents] = useState({});
//  const selectedRecipe = Recipes.find(
//     (recipe) => recipe.idMeal === RecipeId
// );

// if (!selectedRecipe) return null;

//     for(let i =0; i < Recipes.length; i++)
//     {
//         if(selectedRecipe)
//         {
//             setIngredents(Recipes[i]);
//             return;
//         }
//     }
   
//     console.log(IngredentContainer);
    

//     return (<PoPUpRecipe>
         
        

//         <button
//             onClick={() => {
//                 setIscliked(false)
//             }}
//             className={Styles.Buutton}>X</button>
//         <h2 className={Styles.recipeName}> </h2>
//         <h3 className={Styles.IngredientsHeadlin}>Ingredents:</h3>
//         <ul className={Styles.ListContaner}>fetchIngredients</ul>

//         <div>
//             <h3 className={Styles.InstructionsHeadlin}>Instructions:</h3>
//             <p className={Styles.recipeInstructions}>$strInstructions</p>
//         </div>

//     </PoPUpRecipe>
//     )







// }
// export default PoPUpRecipecard


// const PoPUpRecipe = styled.div`
//     // display: none;
//     position: fixed;
//     top: 50%;
//     left: 50%;
//     transform: translate(-50%, -50%);
//     background-color: rgb(211, 161, 85);
//     -webkit-transform: translate(-50%, -50%);
//     background-color: #694c2f;
//     border: 12px;
//     width: 40%;
//     height: 60%;
//     font-size: 20px;
//     transition: all 0.5s ease-in-out;
//     overflow-y: scroll;

//     &::-webkit-scrollbar{
//     width: 10px;
// }

// &::-webkit-scrollbar-thumb{
//     background: #b5b5ba;
//     border-radius: 16px;
//     --webkit-border-radius:16px;
// }

// `


import React from "react";
import Styles from "./PopUpRecipe.module.css";
import styled from "styled-components";

const PoPUpRecipecard = ({ RecipeId, Recipes, setIscliked }) => {
    // Find the recipe selected by the user
    const selectedRecipe = Recipes.find(
        (recipe) => String(recipe.idMeal) === String(RecipeId)
    );

    // Prevent errors if no recipe is found
    if (!selectedRecipe) {
        return null;
    }

    // Extract ingredients and measurements
    const Ingredients = [];

    for (let i = 1; i <= 20; i++) {
        const ingredient = selectedRecipe[`strIngredient${i}`];
        const measure = selectedRecipe[`strMeasure${i}`];

        if (ingredient && ingredient.trim()) {
            Ingredients.push(`${measure || ""} ${ingredient}`);
        }
    }

    return (
        <PoPUpRecipe>
            <button
                onClick={() => setIscliked(false)}
                className={Styles.Buutton}
            >
                X
            </button>

            <h2 className={Styles.recipeName}>
                {selectedRecipe.strMeal}
            </h2>

            <h3 className={Styles.IngredientsHeadlin}>
                Ingredients:
            </h3>

            <ul className={Styles.ListContaner}>
                {Ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>

            <h3 className={Styles.InstructionsHeadlin}>
                Instructions:
            </h3>

            <p className={Styles.recipeInstructions}>
                {selectedRecipe.strInstructions}
            </p>
        </PoPUpRecipe>
    );
};

export default PoPUpRecipecard;

const PoPUpRecipe = styled.div`
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: #694c2f;
    width: 40%;
    height: 60%;
    font-size: 20px;
    overflow-y: scroll;
`
