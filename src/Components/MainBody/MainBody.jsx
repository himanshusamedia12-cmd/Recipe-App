import React, { useState, useEffect } from "react";
import Styles from "./MainBody.module.css";
import styled from "styled-components";
import RecipeCard from "../others/PopUpRecipe/PopUpRecipe";
import PoPUpRecipecard from "../others/PopUpRecipe/PopUpRecipe";

const MainBody = ({ RecipeName }) => {
    const [RecipeId, setRecipeId] = useState('');
    const [Recipes, setRecipes] = useState([]);
    const [Iscliked, setIscliked] = useState(false);
    
    useEffect(() => {
        fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${RecipeName}`
        )
            .then((res) => res.json())
            .then((data) => setRecipes(data.meals || []))
            .catch((error) => console.error(error));

    }, [RecipeName]);

    


    return (<div className={Styles.MainBody}>
        {Recipes.map((props) => {
        
           
       return  ( <div className={Styles.RecipeCard} key={props.idMeal}>
                <div className={Styles.RecipeImgContainer}>
                    <img className={Styles.RecipeImg}
                        src={props.strMealThumb}
                        alt={props.strMeal} />
                </div>
                <div className={Styles.RecipeContain}>
                    <p className={Styles.RecipeName}><span>{props.strMeal}</span></p>
                    <p className={Styles.RecipeCatagary}>Catagary: <span> {props.strCategory}</span></p>
                    <a className={Styles.RecipeDiscription} href={props.strYoutube}>Watch Recipe</a>
                    <div className={Styles.ViewButtonContaine}>
                        <button  
                       
                        onClick={() =>{
                            setRecipeId(props.idMeal);
                            setIscliked(true);
                          
                                     }}
                     
                     className={Styles.ViewButton}>View Recipe</button>
                    </div>
                </div>
            </div>)

         


            
        })}
     
            
         {Iscliked ? <PoPUpRecipecard RecipeId={RecipeId} Recipes={Recipes} setIscliked={setIscliked}/>:" " }
          

    </div>


    )
}

export default MainBody




