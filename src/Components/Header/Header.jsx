import React from "react";
import SearchIcon from '@mui/icons-material/Search';
import Styles from "./Header.module.css"
const Header = ({RecipeName,setRecipesName, setisINsearch}) =>{

    return(<div className={Styles.HeaderContainer}>

       <img className={Styles.Logo} src="/RecipeLogo.png" alt="" />
       <div className={Styles.searchContainer}>
           <SearchIcon className={Styles.mySearchIcon}/>
          
           <input 
           value={RecipeName}
           onChange={(e) =>{
            setisINsearch(true)
            setRecipesName(e.target.value);
         }}

           className={Styles.input} type="text" />
       </div>
    </div>)
}

export default Header