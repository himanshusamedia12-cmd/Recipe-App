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
    width: 90%;
    height: 60%;
    font-size: 20px;
    overflow-y: scroll;
`
