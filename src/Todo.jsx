import * as Checkbox from '@radix-ui/react-checkbox';
import { CheckIcon } from "@radix-ui/react-icons";
import "./index.css"

import { useState } from 'react';
import {useEffect} from 'react' ;




/* IDEA: set goals and have progress bar for numerical ones */


function Todo()
{
    /* when checkbox is added to the array it is by default checked?
    /* issue to note: the first component of this type that is added has a very large click area */

    const[isChecked,setCheck] = useState(true);  /* later need to set default value dependant on previous info */


    const[taskName,setTaskName] = useState(" ");

    
    function HandleSubmit() {

        setCheck(!isChecked);

        console.log(isChecked);
    }

    
    

    useEffect(() => {
        setTaskName(prompt("Task Name:"));

        
        
   
  }, []); 




    return(

    <div className = 'checkBoxContainer'>

    <div className = "todoBox">

        <div style={{ display: "flex", alignItems: "center" }}>
        <Checkbox.Root className="CheckboxRoot" 
        onCheckedChange={HandleSubmit} >
		    <Checkbox.Indicator className="CheckboxIndicator">
			    <CheckIcon />
		    </Checkbox.Indicator>
		</Checkbox.Root>
		<label className="Label" htmlFor="c1">
        {taskName}
		</label>
        </div>

    </div>

    </div>

    
)


}

export default Todo